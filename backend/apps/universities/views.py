"""
Universities Views
"""
from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import OrderingFilter
from .models import City, Institution
from .serializers import CitySerializer, InstitutionSerializer, InstitutionListSerializer


class CityListView(generics.ListAPIView):
    """List all active cities"""
    queryset = City.objects.filter(is_active=True)
    serializer_class = CitySerializer


class InstitutionListView(generics.ListAPIView):
    """List all active institutions with filtering"""
    queryset = Institution.objects.filter(is_active=True)
    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = {
        'city__name': ['exact', 'icontains'],
        'institution_type': ['exact'],
        'is_partner': ['exact'],
        'has_april_intake': ['exact'],
        'has_october_intake': ['exact'],
    }
    ordering_fields = ['order', 'name', 'tuition_annual']
    
    def get_serializer_class(self):
        if self.request.query_params.get('simple'):
            return InstitutionListSerializer
        return InstitutionSerializer


class InstitutionDetailView(generics.RetrieveAPIView):
    """Get single institution by slug"""
    queryset = Institution.objects.filter(is_active=True)
    serializer_class = InstitutionSerializer
    lookup_field = 'slug'
