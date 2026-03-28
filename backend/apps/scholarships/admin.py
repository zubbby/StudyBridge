"""
Scholarships Admin
"""
from django.contrib import admin
from .models import Scholarship, ScholarshipDeadline


class ScholarshipDeadlineInline(admin.TabularInline):
    model = ScholarshipDeadline
    extra = 1


@admin.register(Scholarship)
class ScholarshipAdmin(admin.ModelAdmin):
    list_display = [
        'name', 'provider', 'scholarship_type',
        'is_full_scholarship', 'is_featured',
        'order', 'is_active'
    ]
    list_editable = ['is_featured', 'order', 'is_active']
    search_fields = ['name', 'provider', 'description']
    prepopulated_fields = {'slug': ('name',)}
    list_filter = ['scholarship_type', 'is_full_scholarship', 'badge_color']
    inlines = [ScholarshipDeadlineInline]
