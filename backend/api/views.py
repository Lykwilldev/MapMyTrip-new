from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from rest_framework import generics, viewsets, status
from .serializers import UserSerializer, TripSerializer, PublicUserSerializer, CommentSerializer
from rest_framework.permissions import AllowAny,IsAuthenticated
from .models import Trip, TripImage, User
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

# Trip

class TripListCreate(generics.ListCreateAPIView):
    serializer_class = TripSerializer
    permission_classes = [IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser, JSONParser)

    def get_queryset(self):
        user = self.request.user
        return(Trip.objects.filter(author = user))
        

    def create(self,request,*args,**kwargs):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception = True)
        
        trip = serializer.save(author=self.request.user)

        #Picture Uploads (multiple, up to 5)
        images = request.FILES.getlist('images')
        if len(images) > 5:
            return Response({"detail": "Cannot post more than 5 images"},
                            status=status.HTTP_400_BAD_REQUEST)

        
        for image in images:
            TripImage.objects.create(trip=trip, image=image)

        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status = status.HTTP_201_CREATED, headers=headers )

        
       
class ToggleLikeTripView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request, trip_id):
        trip = get_object_or_404(Trip, id=trip_id)
        user = request.user
        if trip.likes.filter(id=user.id).exists():
            trip.likes.remove(user)
            return Response({'status': 'unliked', 'total_likes': trip.total_likes()})
        else:
            trip.likes.add(user)
            return Response({'status': 'liked', 'total_likes': trip.total_likes()})

class AllTripList(generics.ListAPIView):
    serializer_class = TripSerializer
    permission_classes = [AllowAny]
    queryset = Trip.objects.all()

class GetTripByUser(generics.ListAPIView):
    serializer_class = TripSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        username = self.kwargs['username']
        return Trip.objects.filter(author__username=username)


class TripDelete(generics.DestroyAPIView,):
    
    serializer_class = TripSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Trip.objects.filter(author=user)


#User


class CreateUserView(generics.ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class ShowCurrentUserView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user
    
class RetrieveUserView(generics.RetrieveAPIView):
    queryset = User.objects.all()
    serializer_class = PublicUserSerializer
    permission_classes = [IsAuthenticated]
    lookup_field = 'username'

class CreateCommentView(generics.CreateAPIView):
    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        trip_id = self.kwargs['trip_id']
        trip = get_object_or_404(Trip, id=trip_id)
        serializer.save(author=self.request.user, trip=trip)





