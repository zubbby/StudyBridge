"""
Universities Admin
"""
from django.contrib import admin
from .models import City, Institution, Program


class ProgramInline(admin.TabularInline):
    model = Program
    extra = 1


@admin.register(City)
class CityAdmin(admin.ModelAdmin):
    list_display = ['name', 'region', 'is_featured', 'order', 'is_active']
    list_editable = ['is_featured', 'order', 'is_active']
    search_fields = ['name', 'region']


@admin.register(Institution)
class InstitutionAdmin(admin.ModelAdmin):
    list_display = [
        'name', 'city', 'institution_type',
        'is_partner', 'is_primary_partner',
        'order', 'is_active'
    ]
    list_editable = ['is_partner', 'is_primary_partner', 'order', 'is_active']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    list_filter = ['institution_type', 'is_partner', 'city']
    inlines = [ProgramInline]
