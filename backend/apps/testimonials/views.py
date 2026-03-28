"""
Testimonials Views
"""
from rest_framework import generics
from .models import Testimonial
from .serializers import TestimonialSerializer


class TestimonialListView(generics.ListAPIView):
    """List all active testimonials"""
    queryset = Testimonial.objects.filter(is_active=True)
    serializer_class = TestimonialSerializer


class FeaturedTestimonialView(generics.ListAPIView):
    """Get featured testimonials"""
    queryset = Testimonial.objects.filter(is_active=True, is_featured=True)
    serializer_class = TestimonialSerializer
