"""
SiteConfig Serializers
"""
from rest_framework import serializers
from .models import SiteConfig, IntakeInfo, RequiredDocument, TrustBadge


class SiteConfigSerializer(serializers.ModelSerializer):
    """Full site configuration"""
    class Meta:
        model = SiteConfig
        exclude = ['created_at', 'updated_at']


class IntakeInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = IntakeInfo
        fields = '__all__'


class RequiredDocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = RequiredDocument
        fields = ['name', 'description', 'is_required']


class TrustBadgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrustBadge
        fields = ['icon', 'value', 'suffix', 'label', 'is_verified']


class PublicSiteConfigSerializer(serializers.Serializer):
    """Public-facing site config"""
    name = serializers.CharField()
    tagline = serializers.CharField()
    description = serializers.CharField()
    url = serializers.URLField()
    email = serializers.CharField()
    phone = serializers.CharField()
    whatsapp = serializers.CharField()
    addresses = serializers.DictField()
    social = serializers.DictField()
    registration = serializers.DictField()
