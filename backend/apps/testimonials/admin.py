"""
Testimonials Admin
"""
from django.contrib import admin
from .models import Testimonial, JourneyDeepDive, JourneyStat


class JourneyStatInline(admin.TabularInline):
    model = JourneyStat
    extra = 1


class JourneyDeepDiveInline(admin.StackedInline):
    model = JourneyDeepDive
    inlines = [JourneyStatInline]
    extra = 0


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = [
        'full_name', 'origin_city', 'destination_city', 'year',
        'is_featured', 'is_deep_dive', 'is_active'
    ]
    list_editable = ['is_featured', 'is_deep_dive', 'is_active']
    search_fields = ['full_name', 'quote', 'outcome']
    list_filter = ['color', 'rating', 'year']
    inlines = [JourneyDeepDiveInline]


@admin.register(JourneyDeepDive)
class JourneyDeepDiveAdmin(admin.ModelAdmin):
    inlines = [JourneyStatInline]
