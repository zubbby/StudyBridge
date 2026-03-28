"""
Services Admin
"""
from django.contrib import admin
from .models import Service, ServiceFeature, ServiceDetail


class ServiceFeatureInline(admin.TabularInline):
    model = ServiceFeature
    extra = 1


class ServiceDetailInline(admin.TabularInline):
    model = ServiceDetail
    extra = 1


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'is_featured', 'is_popular', 'is_active', 'order']
    list_editable = ['is_featured', 'is_popular', 'is_active', 'order']
    search_fields = ['name', 'short_description']
    prepopulated_fields = {'slug': ('name',)}
    inlines = [ServiceFeatureInline, ServiceDetailInline]
    list_filter = ['is_featured', 'is_popular', 'color']
