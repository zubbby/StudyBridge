"""
SiteConfig Views
"""
from rest_framework import generics, viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.conf import settings
from .models import SiteConfig, IntakeInfo, RequiredDocument, TrustBadge
from .serializers import (
    SiteConfigSerializer,
    IntakeInfoSerializer,
    RequiredDocumentSerializer,
    TrustBadgeSerializer,
    PublicSiteConfigSerializer,
)


@api_view(['GET'])
def public_config(request):
    """Get public site configuration"""
    config = SiteConfig.get()
    intake = IntakeInfo.objects.filter(is_active=True).first()
    
    data = {
        'site': {
            'name': config.name,
            'tagline': config.tagline,
            'description': config.description,
            'url': config.url,
        },
        'contact': {
            'email': config.email_primary,
            'phone': {
                'display': config.phone_display,
                'primary': config.phone_primary,
                'secondary': config.phone_secondary,
            },
            'whatsapp': {
                'number': config.whatsapp_number,
                'message': config.whatsapp_message,
            },
            'addresses': {
                'nigeria': config.address_nigeria,
                'japan': config.address_japan,
            },
        },
        'intake': IntakeInfoSerializer(intake).data if intake else None,
        'required_documents': RequiredDocumentSerializer(
            RequiredDocument.objects.filter(is_required=True),
            many=True
        ).data,
        'trust_badges': TrustBadgeSerializer(
            TrustBadge.objects.filter(is_active=True),
            many=True
        ).data,
    }
    
    return Response(data)


class SiteConfigViewSet(viewsets.ModelViewSet):
    """Admin CRUD for site config"""
    queryset = SiteConfig.objects.all()
    serializer_class = SiteConfigSerializer


class IntakeInfoViewSet(viewsets.ModelViewSet):
    """Admin CRUD for intake info"""
    queryset = IntakeInfo.objects.all()
    serializer_class = IntakeInfoSerializer


class RequiredDocumentViewSet(viewsets.ModelViewSet):
    queryset = RequiredDocument.objects.all()
    serializer_class = RequiredDocumentSerializer


class TrustBadgeViewSet(viewsets.ModelViewSet):
    queryset = TrustBadge.objects.all()
    serializer_class = TrustBadgeSerializer
