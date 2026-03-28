"""
Pages Admin
"""
from django.contrib import admin
from .models import Page, PageSection, SectionItem


class SectionItemInline(admin.TabularInline):
    model = SectionItem
    extra = 1
    ordering = ['order']


class PageSectionInline(admin.StackedInline):
    model = PageSection
    extra = 1
    ordering = ['order']


@admin.register(Page)
class PageAdmin(admin.ModelAdmin):
    list_display = ['title', 'slug', 'is_active', 'order']
    list_editable = ['is_active', 'order']
    search_fields = ['title', 'slug']
    prepopulated_fields = {'slug': ('title',)}
    inlines = [PageSectionInline]
    fieldsets = (
        ('Basic', {
            'fields': ('slug', 'title', 'is_active', 'order')
        }),
        ('SEO', {
            'fields': ('seo_title', 'seo_description', 'og_image'),
            'classes': ('collapse',)
        }),
    )


@admin.register(PageSection)
class PageSectionAdmin(admin.ModelAdmin):
    list_display = ['page', 'section_type', 'title', 'order', 'is_active']
    list_filter = ['section_type', 'page']
    inlines = [SectionItemInline]
    list_editable = ['order', 'is_active']


@admin.register(SectionItem)
class SectionItemAdmin(admin.ModelAdmin):
    list_display = ['section', 'title', 'value', 'order']
    list_editable = ['order']
