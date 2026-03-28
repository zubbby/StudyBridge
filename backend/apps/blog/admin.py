"""
Blog Admin
"""
from django.contrib import admin
from .models import BlogCategory, BlogPost, ResourceDownload


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'color', 'order', 'is_active']
    list_editable = ['color', 'order', 'is_active']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = [
        'title', 'category', 'author', 'status',
        'is_featured', 'published_at'
    ]
    list_editable = ['status', 'is_featured']
    list_filter = ['status', 'category', 'is_featured']
    search_fields = ['title', 'content']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'published_at'


@admin.register(ResourceDownload)
class ResourceDownloadAdmin(admin.ModelAdmin):
    list_display = ['title', 'is_featured', 'download_count', 'is_active']
    list_editable = ['is_featured', 'is_active']
