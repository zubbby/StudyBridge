"""
Universities Serializers
"""
from rest_framework import serializers
from .models import City, Institution, Program


class CitySerializer(serializers.ModelSerializer):
    class Meta:
        model = City
        fields = [
            'name', 'region', 'tagline', 'description',
            'cost_range', 'tags', 'is_featured'
        ]


class ProgramSerializer(serializers.ModelSerializer):
    class Meta:
        model = Program
        fields = ['name', 'description', 'duration', 'tuition', 'requirements']


class InstitutionSerializer(serializers.ModelSerializer):
    city = CitySerializer(read_only=True)
    programs = ProgramSerializer(many=True, read_only=True)
    
    class Meta:
        model = Institution
        fields = [
            'slug', 'name', 'institution_type', 'city',
            'location_detail', 'description', 'short_description',
            'is_partner', 'is_primary_partner', 'logo', 'cover_image',
            'tags', 'tuition_annual', 'enrollment_fee',
            'has_april_intake', 'has_october_intake',
            'website_url', 'programs'
        ]


class InstitutionListSerializer(serializers.ModelSerializer):
    """Lightweight list serializer"""
    city = serializers.StringRelatedField()
    
    class Meta:
        model = Institution
        fields = [
            'slug', 'name', 'institution_type', 'city',
            'is_partner', 'is_primary_partner',
            'tags', 'tuition_annual'
        ]
