"""
Testimonials URLs
"""
from django.urls import path
from . import views

urlpatterns = [
    path('testimonials/', views.TestimonialListView.as_view(), name='testimonial-list'),
    path('testimonials/featured/', views.FeaturedTestimonialView.as_view(), name='testimonial-featured'),
]
