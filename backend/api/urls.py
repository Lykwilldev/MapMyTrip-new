from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import  CreateUserView, ShowCurrentUserView, RetrieveUserView

router = DefaultRouter()



urlpatterns = [
    path('trips/', views.TripListCreate.as_view(), name='trip-list-create-user'),
    path('trips/all/',views.AllTripList.as_view(), name = 'trip-list-all'),
    path('trips/<int:trip_id>/toggle-like/', views.ToggleLikeTripView.as_view(), name='toggle-like-trip'),
    path('trips/<int:trip_id>/comments/', views.CreateCommentView.as_view(), name='create-comment'),
    path('trips/delete/<int:pk>/', views.TripDelete.as_view(), name='trip-delete'),
    path('trips/<str:username>/', views.GetTripByUser.as_view(), name='trip-by-user'),
    path('user/register/', CreateUserView.as_view(), name='register'),
    path('user/', ShowCurrentUserView.as_view(), name='current_user'),
    path('user/<str:username>/', RetrieveUserView.as_view(), name='retrieve_user'),
    path('token/', TokenObtainPairView.as_view(), name='get_token'),
    path('token/refresh/', TokenRefreshView.as_view(), name='refresh'),
    path('', include(router.urls)),
]