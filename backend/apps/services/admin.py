"""
Services Admin - Manage service offerings
"""
from django.contrib import admin
from .models import Service, ServiceFeature, ServiceDetail


class ServiceFeatureInline(admin.TabularInline):
    """Features/benefits of a service"""
    model = ServiceFeature
    extra = 0
    fields = ['text', 'order']
    ordering = ['order']
    verbose_name = 'Feature'
    verbose_name_plural = 'Features'


class ServiceDetailInline(admin.TabularInline):
    """Detailed breakdown (like N5 program structure)"""
    model = ServiceDetail
    extra = 0
    fields = ['label', 'hours', 'percent', 'order']
    ordering = ['order']
    verbose_name = 'Program Detail'
    verbose_name_plural = 'Program Details'


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    """Service offerings shown on the website"""
    
    list_display = [
        'name',
        'is_featured',
        'is_popular',
        'is_active',
        'order',
    ]
    list_editable = ['is_featured', 'is_popular', 'is_active', 'order']
    search_fields = ['name', 'short_description', 'full_description']
    prepopulated_fields = {'slug': ('name',)}
    list_filter = ['is_featured', 'is_popular', 'is_active', 'color']
    inlines = [ServiceFeatureInline, ServiceDetailInline]
    
    fieldsets = (
        ('Service Info', {
            'fields': (
                'name',
                'slug',
                'icon',
            ),
            'description': 'Create and manage services'
        }),
        ('Descriptions', {
            'fields': (
                'short_description',
                'full_description',
            ),
            'description': 'Short description appears on cards, full on detail page'
        }),
        ('Visual', {
            'fields': (
                'image',
                'color',
            ),
            'description': 'Accent color and image'
        }),
        ('Badges', {
            'fields': (
                'is_featured',
                'is_popular',
            ),
            'description': 'Featured shows prominently, Popular shows badge'
        }),
        ('Info', {
            'fields': (
                'price_info',
                'duration_info',
            ),
            'description': 'Optional pricing and duration details'
        }),
        ('Settings', {
            'fields': (
                'order',
                'is_active',
            ),
        }),
    )
    
    verbose_name = 'Service'
    verbose_name_plural = 'Services'
