"""
Testimonials Serializers
"""
from rest_framework import serializers
from .models import Testimonial, JourneyDeepDive, JourneyStat


class JourneyStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = JourneyStat
        fields = ['label', 'value', 'order']


class JourneyDeepDiveSerializer(serializers.ModelSerializer):
    stats = JourneyStatSerializer(many=True, read_only=True)
    
    class Meta:
        model = JourneyDeepDive
        fields = [
            'title', 'subtitle', 'before_state', 'after_state', 'stats'
        ]


class TestimonialSerializer(serializers.ModelSerializer):
    deep_dive = JourneyDeepDiveSerializer(read_only=True)
    location_display = serializers.CharField(read_only=True)
    
    class Meta:
        model = Testimonial
        fields = [
            'id', 'full_name', 'initials', 'photo',
            'origin_city', 'destination_city', 'year',
            'quote', 'outcome', 'rating', 'color',
            'is_featured', 'is_deep_dive',
            'location_display', 'deep_dive'
        ]
