"""
Pages Views
"""
from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Page
from .serializers import PageSerializer, PageListSerializer


@api_view(['GET'])
def page_detail(request, slug):
    """Get a single page with all sections"""
    page = get_object_or_404(Page, slug=slug, is_active=True)
    serializer = PageSerializer(page)
    return Response(serializer.data)


@api_view(['GET'])
def page_list(request):
    """List all active pages"""
    pages = Page.objects.filter(is_active=True)
    serializer = PageListSerializer(pages, many=True)
    return Response(serializer.data)


class PageViewSet(viewsets.ModelViewSet):
    """Admin CRUD for pages"""
    queryset = Page.objects.all()
    serializer_class = PageSerializer
    lookup_field = 'slug'
