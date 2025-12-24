from django.db import models
from django.contrib.auth.models import AbstractUser
from PIL import Image, ImageOps
import os


class User(AbstractUser):
    bio = models.TextField(blank=True, null=True)
    home = models.CharField(max_length=50, blank=True, null=True)
    picture = models.ImageField(blank=True, null=True, default='profile_pics/default.png', upload_to='profile_pics/')
    favourite_trip = models.ForeignKey('Trip',on_delete=models.SET_NULL, null=True, blank=True)

    def save(self,*args,**kwargs):
        super().save(*args,**kwargs)
        if self.picture:
            img_path = self.picture.path
            if os.path.exists(img_path):
                img = Image.open(img_path)
                if img.height > 300 or img.width > 300:
                    output_size = (300,300)
                    img.thumbnail(output_size)
                    img.save(img_path,optimize=True, quality=85)

    def __str__(self):
        return self.username


class Trip(models.Model):
    Destination = models.CharField(max_length=50)
    Description = models.TextField()
    Start_Date = models.DateField()
    End_Date = models.DateField()
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='trips')
    posted_at = models.DateTimeField(auto_now_add=True)
    likes = models.ManyToManyField(User, related_name='liked_trips', blank=True)
    
    def total_likes(self):
        return self.likes.count()
    
    

                    
class TripImage(models.Model):
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE,related_name='images')
    image = models.ImageField(upload_to='images/',blank=True,null=True)

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.image:
            img_path = self.image.path
            if os.path.exists(img_path):
                img = Image.open(img_path)
                img = ImageOps.exif_transpose(img)
                if img.height > 1920 or img.width > 1920:
                    output_size = (1920,1920)
                    img.thumbnail(output_size)
                    
                    img.save(img_path,optimize=True, quality=85)

class Comment(models.Model):
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)