"""
Navigation Admin
"""
from django.contrib import admin
from .models import NavItem


class NavItemInline(admin.TabularInline):
    model = NavItem
    fk_name = 'parent'
    extra = 1


@admin.register(NavItem)
class NavItemAdmin(admin.ModelAdmin):
    list_display = [
        'label', 'href', 'parent', 'order',
        'is_highlighted', 'show_in_main_nav', 'show_in_footer',
        'is_active'
    ]
    list_editable = [
        'order', 'is_highlighted', 'show_in_main_nav',
        'show_in_footer', 'is_active'
    ]
    search_fields = ['label', 'href']
    list_filter = ['show_in_main_nav', 'show_in_footer', 'is_highlighted']
    inlines = [NavItemInline]
