"""
Services URLs
"""
from django.urls import path
from . import views

urlpatterns = [
    path('services/', views.ServiceListView.as_view(), name='service-list'),
    path('services/<str:slug>/', views.ServiceDetailView.as_view(), name='service-detail'),
]
