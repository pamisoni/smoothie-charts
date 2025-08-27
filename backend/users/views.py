from django.shortcuts import render

# Create your views here.
# backend/users/views.py
from rest_framework.generics import CreateAPIView
from .serializers import UserSerializer
from .models import User

class UserCreateAPIView(CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer