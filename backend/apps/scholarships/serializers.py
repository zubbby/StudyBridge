"""
Scholarships Serializers
"""
from rest_framework import serializers
from .models import Scholarship, ScholarshipDeadline


class ScholarshipDeadlineSerializer(serializers.ModelSerializer):
    class Meta:
        model = ScholarshipDeadline
        fields = ['deadline_name', 'deadline_date', 'notes']


class ScholarshipSerializer(serializers.ModelSerializer):
    deadlines = ScholarshipDeadlineSerializer(many=True, read_only=True)
    
    class Meta:
        model = Scholarship
        fields = [
            'slug', 'name', 'provider', 'scholarship_type',
            'badge_text', 'badge_color',
            'is_full_scholarship', 'coverage_details',
            'monthly_stipend', 'tuition_coverage', 'travel_coverage',
            'description', 'eligibility', 'requirements',
            'application_process', 'selection_process', 'timeline',
            'official_url', 'logo',
            'deadlines'
        ]


class ScholarshipListSerializer(serializers.ModelSerializer):
    """Lightweight list serializer"""
    class Meta:
        model = Scholarship
        fields = [
            'slug', 'name', 'provider', 'badge_text',
            'badge_color', 'is_full_scholarship', 'is_featured'
        ]
