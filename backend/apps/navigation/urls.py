"""
Navigation URLs
"""
from django.urls import path
from . import views

urlpatterns = [
    path('navigation/', views.nav_menu, name='nav-menu'),
]
