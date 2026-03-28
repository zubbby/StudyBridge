"""
Blog Views
"""
from rest_framework import generics
from django_filters.rest_framework import DjangoFilterBackend
from .models import BlogCategory, BlogPost, ResourceDownload
from .serializers import (
    BlogCategorySerializer,
    BlogPostListSerializer,
    BlogPostDetailSerializer,
    ResourceDownloadSerializer,
)


class BlogCategoryListView(generics.ListAPIView):
    """List all active categories"""
    queryset = BlogCategory.objects.filter(is_active=True)
    serializer_class = BlogCategorySerializer


class BlogPostListView(generics.ListAPIView):
    """List all published posts with filtering"""
    queryset = BlogPost.objects.filter(status='published')
    serializer_class = BlogPostListSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category__slug', 'tags']


class BlogPostDetailView(generics.RetrieveAPIView):
    """Get single post by slug"""
    queryset = BlogPost.objects.filter(status='published')
    serializer_class = BlogPostDetailSerializer
    lookup_field = 'slug'


class FeaturedPostView(generics.RetrieveAPIView):
    """Get the featured post"""
    serializer_class = BlogPostDetailSerializer
    
    def get_object(self):
        return BlogPost.objects.filter(
            status='published', 
            is_featured=True
        ).first()


class ResourceDownloadListView(generics.ListAPIView):
    """List all downloadable resources"""
    queryset = ResourceDownload.objects.filter(is_active=True)
    serializer_class = ResourceDownloadSerializer
