"""
Pages Admin - User-friendly content management
"""
from django.contrib import admin
from .models import Page, PageSection, SectionItem


class SectionItemInline(admin.TabularInline):
    """Items within a section (team members, features, etc.)"""
    model = SectionItem
    extra = 0
    ordering = ['order']
    
    fields = [
        'order',
        'title',
        'subtitle',
        'description',
        'image',
        'value',
        'link_text',
        'link_url',
    ]
    
    verbose_name = 'Item'
    verbose_name_plural = 'Items'


class PageSectionInline(admin.StackedInline):
    """Sections within a page"""
    model = PageSection
    extra = 0
    ordering = ['order']
    inlines = [SectionItemInline]
    
    fieldsets = (
        ('Section Info', {
            'fields': (
                'order',
                'section_type',
                'title',
                'subtitle',
                'is_active',
            ),
        }),
        ('Content', {
            'fields': ('content',),
        }),
        ('Hero Settings', {
            'fields': (
                'hero_badge',
                'hero_cta_text',
                'hero_cta_link',
                'hero_image',
            ),
            'classes': ('collapse',),
            'description': 'Only used for Hero sections'
        }),
        ('Styling', {
            'fields': (
                'background_color',
                'accent_color',
            ),
            'classes': ('collapse',),
        }),
    )
    
    verbose_name = 'Page Section'
    verbose_name_plural = 'Page Sections'


@admin.register(Page)
class PageAdmin(admin.ModelAdmin):
    """Main pages of the website"""
    
    list_display = [
        'title',
        'slug',
        'is_active',
        'order',
    ]
    list_editable = ['is_active', 'order']
    search_fields = ['title', 'slug']
    prepopulated_fields = {'slug': ('title',)}
    inlines = [PageSectionInline]
    
    fieldsets = (
        ('Page Info', {
            'fields': (
                'title',
                'slug',
                'is_active',
                'order',
            ),
            'description': 'Create and manage website pages'
        }),
        ('SEO Settings', {
            'fields': (
                'seo_title',
                'seo_description',
                'og_image',
            ),
            'classes': ('collapse',),
            'description': 'Search engine optimization'
        }),
    )
    
    verbose_name = 'Page'
    verbose_name_plural = 'Pages'


@admin.register(PageSection)
class PageSectionAdmin(admin.ModelAdmin):
    """Individual sections within pages"""
    
    list_display = [
        'page',
        'section_type',
        'title',
        'order',
        'is_active',
    ]
    list_filter = [
        'page',
        'section_type',
        'is_active',
    ]
    list_editable = ['order', 'is_active']
    search_fields = ['title', 'page__title']
    inlines = [SectionItemInline]
    
    fieldsets = (
        ('Section Details', {
            'fields': (
                'page',
                'section_type',
                'title',
                'subtitle',
                'content',
                'order',
                'is_active',
            ),
        }),
        ('Hero Settings (for Hero sections)', {
            'fields': (
                'hero_image',
                'hero_badge',
                'hero_cta_text',
                'hero_cta_link',
            ),
            'classes': ('collapse',),
        }),
        ('Appearance', {
            'fields': (
                'background_color',
                'accent_color',
            ),
            'classes': ('collapse',),
        }),
    )
    
    verbose_name = 'Page Section'
    verbose_name_plural = 'Page Sections'


@admin.register(SectionItem)
class SectionItemAdmin(admin.ModelAdmin):
    """Items within sections (cards, team members, etc.)"""
    
    list_display = [
        'title',
        'section',
        'order',
        'is_active',
    ]
    list_filter = [
        'section__page',
        'is_active',
    ]
    list_editable = ['order', 'is_active']
    search_fields = ['title', 'description']
    
    fieldsets = (
        ('Item Details', {
            'fields': (
                'section',
                'title',
                'subtitle',
                'description',
                'icon',
                'image',
                'order',
                'is_active',
            ),
        }),
        ('Link/Button', {
            'fields': (
                'link_text',
                'link_url',
            ),
            'classes': ('collapse',),
        }),
        ('Special Fields', {
            'fields': (
                'value',
                'suffix',
                'step_number',
                'duration',
            ),
            'classes': ('collapse',),
            'description': 'For stats, timelines, and process steps'
        }),
    )
    
    verbose_name = 'Section Item'
    verbose_name_plural = 'Section Items'
