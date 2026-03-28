"""
Scholarships URLs
"""
from django.urls import path
from . import views

urlpatterns = [
    path('scholarships/', views.ScholarshipListView.as_view(), name='scholarship-list'),
    path('scholarships/featured/', views.FeaturedScholarshipView.as_view(), name='scholarship-featured'),
    path('scholarships/<str:slug>/', views.ScholarshipDetailView.as_view(), name='scholarship-detail'),
]
