"""
Services Serializers
"""
from rest_framework import serializers
from .models import Service, ServiceFeature, ServiceDetail


class ServiceFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceFeature
        fields = ['text', 'order']


class ServiceDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceDetail
        fields = ['label', 'hours', 'percent', 'order']


class ServiceSerializer(serializers.ModelSerializer):
    features = ServiceFeatureSerializer(many=True, read_only=True)
    details = ServiceDetailSerializer(many=True, read_only=True)
    
    class Meta:
        model = Service
        fields = [
            'slug', 'name', 'icon', 'short_description', 'full_description',
            'is_featured', 'is_popular', 'image', 'color',
            'price_info', 'duration_info',
            'features', 'details'
        ]
