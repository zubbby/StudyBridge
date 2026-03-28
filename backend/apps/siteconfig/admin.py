"""
SiteConfig Admin Configuration
"""
from django.contrib import admin
from .models import SiteConfig, IntakeInfo, RequiredDocument, TrustBadge


@admin.register(SiteConfig)
class SiteConfigAdmin(admin.ModelAdmin):
    fieldsets = (
        ('Basic Info', {
            'fields': ('name', 'legal_name', 'tagline', 'description', 'url')
        }),
        ('Contact', {
            'fields': (
                'email_primary', 'email_secondary',
                'phone_primary', 'phone_secondary', 'phone_display',
                'whatsapp_number', 'whatsapp_message'
            )
        }),
        ('Addresses', {
            'fields': ('address_nigeria', 'address_japan')
        }),
        ('Registration', {
            'fields': ('registration_authority', 'registration_number')
        }),
        ('CEO', {
            'fields': ('ceo_name', 'ceo_title', 'ceo_image', 'ceo_bio')
        }),
        ('Social Media', {
            'fields': ('instagram_url', 'facebook_url', 'tiktok_url', 'twitter_url')
        }),
        ('SEO', {
            'fields': ('default_seo_title', 'default_seo_description', 'default_og_image')
        }),
        ('Analytics', {
            'fields': ('google_analytics_id',)
        }),
    )
    
    def has_add_permission(self, request):
        # Only allow one instance
        return not SiteConfig.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        # Prevent deletion of the singleton
        return False


@admin.register(IntakeInfo)
class IntakeInfoAdmin(admin.ModelAdmin):
    list_display = ['next_intake', 'application_deadline', 'is_active']
    list_editable = ['is_active']


@admin.register(RequiredDocument)
class RequiredDocumentAdmin(admin.ModelAdmin):
    list_display = ['name', 'is_required', 'order']
    list_editable = ['is_required', 'order']
    ordering = ['order']


@admin.register(TrustBadge)
class TrustBadgeAdmin(admin.ModelAdmin):
    list_display = ['icon', 'value', 'suffix', 'label', 'is_verified', 'is_active']
    list_editable = ['is_verified', 'is_active']
