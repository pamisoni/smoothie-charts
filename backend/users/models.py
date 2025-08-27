# Create your models here.
# backend/users/models.py

from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    pass
    # You can add custom fields here
    # For example: 
    # email = models.EmailField(unique=True)