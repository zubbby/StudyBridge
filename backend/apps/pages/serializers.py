"""
Pages Serializers
"""
from rest_framework import serializers
from .models import Page, PageSection, SectionItem


class SectionItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = SectionItem
        fields = [
            'id', 'title', 'subtitle', 'description', 'icon', 'image',
            'value', 'suffix', 'link_text', 'link_url',
            'step_number', 'duration', 'order'
        ]


class PageSectionSerializer(serializers.ModelSerializer):
    items = SectionItemSerializer(many=True, read_only=True)
    
    class Meta:
        model = PageSection
        fields = [
            'id', 'section_type', 'title', 'subtitle', 'content',
            'hero_image', 'hero_badge', 'hero_cta_text', 'hero_cta_link',
            'background_color', 'accent_color', 'items'
        ]


class PageSerializer(serializers.ModelSerializer):
    sections = PageSectionSerializer(many=True, read_only=True)
    
    class Meta:
        model = Page
        fields = [
            'slug', 'title', 'seo_title', 'seo_description', 'og_image',
            'sections'
        ]


class PageListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for page lists"""
    class Meta:
        model = Page
        fields = ['slug', 'title', 'is_active']
