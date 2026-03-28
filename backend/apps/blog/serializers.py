"""
Blog Serializers
"""
from rest_framework import serializers
from .models import BlogCategory, BlogPost, ResourceDownload


class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = ['slug', 'name', 'icon', 'color']


class BlogPostListSerializer(serializers.ModelSerializer):
    category = BlogCategorySerializer(read_only=True)
    
    class Meta:
        model = BlogPost
        fields = [
            'slug', 'title', 'category', 'excerpt',
            'featured_image', 'tags', 'read_time',
            'published_at', 'is_featured'
        ]


class BlogPostDetailSerializer(serializers.ModelSerializer):
    category = BlogCategorySerializer(read_only=True)
    
    class Meta:
        model = BlogPost
        fields = [
            'slug', 'title', 'category', 'excerpt', 'content',
            'author', 'read_time', 'featured_image', 'tags',
            'seo_title', 'seo_description',
            'published_at', 'is_featured'
        ]


class ResourceDownloadSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResourceDownload
        fields = [
            'title', 'description', 'file', 'file_url',
            'icon', 'download_count'
        ]
