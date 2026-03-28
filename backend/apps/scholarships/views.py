"""
Scholarships Views
"""
from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from .models import Scholarship
from .serializers import ScholarshipSerializer, ScholarshipListSerializer


class ScholarshipListView(generics.ListAPIView):
    """List all active scholarships with filtering"""
    queryset = Scholarship.objects.filter(is_active=True)
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['scholarship_type', 'is_full_scholarship']
    
    def get_serializer_class(self):
        if self.request.query_params.get('simple'):
            return ScholarshipListSerializer
        return ScholarshipSerializer


class ScholarshipDetailView(generics.RetrieveAPIView):
    """Get single scholarship by slug"""
    queryset = Scholarship.objects.filter(is_active=True)
    serializer_class = ScholarshipSerializer
    lookup_field = 'slug'


class FeaturedScholarshipView(generics.RetrieveAPIView):
    """Get the featured scholarship (MEXT)"""
    serializer_class = ScholarshipSerializer
    
    def get_object(self):
        return Scholarship.objects.filter(
            is_active=True, 
            is_featured=True
        ).first()
