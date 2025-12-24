from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User
from .models import Trip
from .models import TripImage
from .models import Comment

class CustomUserAdmin(UserAdmin):
    readonly_fields = ('id',)
    fieldsets = UserAdmin.fieldsets + (
        ('Custom Fields', {'fields': ('id','bio','home','picture','favourite_trip')}),
    )
    
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Custom Fields', {'fields': ('id','bio','home','picture','favourite_trip')}),
    )
    list_display = ('username', 'email', 'is_staff')



admin.site.register(User,CustomUserAdmin)
admin.site.register(Trip)
admin.site.register(TripImage)
admin.site.register(Comment)