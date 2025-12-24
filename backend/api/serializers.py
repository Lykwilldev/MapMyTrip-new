from rest_framework import serializers
from .models import Trip, TripImage, User, Comment

class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'picture']

class CommentSerializer(serializers.ModelSerializer):
    author_username = serializers.ReadOnlyField(source='author.username')
    author_picture = serializers.ReadOnlyField(source='author.picture.url')
    class Meta:
        model = Comment
        fields = ['id', 'trip', 'author','author_username','author_picture', 'content', 'created_at']
        extra_kwargs = {'created_at': {'read_only': True}}
        read_only_fields = ['trip', 'author']

class TripImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = TripImage
        fields = ['id','image']

        
class TripSerializer(serializers.ModelSerializer):
    total_likes = serializers.SerializerMethodField()
    is_liked = serializers.SerializerMethodField()
    comments = CommentSerializer(many=True, read_only=True)
    author = AuthorSerializer(read_only=True)
    images = TripImageSerializer(many=True, read_only=True)
    class Meta:
        model = Trip
        fields = ['id', 'Destination', 'Description', 'Start_Date', 'End_Date', 'author', 'posted_at','images', 'total_likes', 'comments','is_liked']
        extra_kwargs = {'posted_at': {'read_only': True}}

    def get_total_likes(self, obj):
        return obj.likes.count()
    def get_is_liked(self, obj):
        user = self.context.get('request').user
        if user.is_authenticated:
            return obj.likes.filter(id=user.id).exists()
        return False

class UserSerializer(serializers.ModelSerializer):
    
    
    favourite_trip = serializers.PrimaryKeyRelatedField(
        queryset=Trip.objects.all(),
        required=False,
        allow_null=True
    )
    class Meta:
        model = User
        # Default fields
        fields = ['id', 'username','first_name','last_name','email', 'password'] 
        # Custom Fields
        fields += ['bio','home','picture','favourite_trip']
        extra_kwargs = {'password': {'write_only': True}}

    def to_representation(self, instance):
        response = super().to_representation(instance)
        if instance.favourite_trip:
             response['favourite_trip'] = TripSerializer(
                instance.favourite_trip, 
                context=self.context
            ).data
            
        return response

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class PublicUserSerializer(serializers.ModelSerializer):
    favourite_trip = TripSerializer(read_only=True)
    class Meta:
        model = User
        fields = ['id', 'username','first_name','last_name','bio','home','picture','favourite_trip']



