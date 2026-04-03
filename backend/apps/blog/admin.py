"""
Blog Admin - Manage articles and blog content
"""
from django.contrib import admin
from .models import BlogCategory, BlogPost, ResourceDownload


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    """Blog post categories"""
    
    list_display = [
        'name',
        'slug',
        'color',
        'order',
        'is_active',
    ]
    list_editable = ['color', 'order', 'is_active']
    search_fields = ['name', 'slug']
    prepopulated_fields = {'slug': ('name',)}
    
    fieldsets = (
        ('Category Info', {
            'fields': ('name', 'slug', 'description', 'icon'),
            'description': 'Create blog post categories'
        }),
        ('Appearance', {
            'fields': ('color',),
        }),
        ('Settings', {
            'fields': ('order', 'is_active'),
        }),
    )
    
    verbose_name = 'Blog Category'
    verbose_name_plural = 'Blog Categories'


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    """Blog articles and guides"""
    
    list_display = [
        'title',
        'category',
        'author',
        'status',
        'is_featured',
        'published_at',
    ]
    list_editable = ['status', 'is_featured']
    list_filter = ['status', 'category', 'is_featured']
    search_fields = ['title', 'excerpt', 'content']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'published_at'
    
    fieldsets = (
        ('Post Info', {
            'fields': (
                'title',
                'slug',
                'category',
                'author',
            ),
            'description': 'Create and manage blog articles'
        }),
        ('Content', {
            'fields': (
                'excerpt',
                'content',
            ),
            'description': 'Post content supports formatting'
        }),
        ('Images', {
            'fields': ('featured_image',),
        }),
        ('Publishing', {
            'fields': (
                'status',
                'is_featured',
                'tags',
                'published_at',
            ),
            'description': 'Control when and how posts appear'
        }),
        ('SEO Settings', {
            'fields': (
                'seo_title',
                'seo_description',
            ),
            'classes': ('collapse',),
            'description': 'Search engine optimization'
        }),
    )
    
    verbose_name = 'Blog Post'
    verbose_name_plural = 'Blog Posts'


@admin.register(ResourceDownload)
class ResourceDownloadAdmin(admin.ModelAdmin):
    """Downloadable resources (PDFs, guides, etc.)"""
    
    list_display = [
        'title',
        'is_featured',
        'download_count',
        'order',
        'is_active',
    ]
    list_editable = ['is_featured', 'order', 'is_active']
    search_fields = ['title', 'description']
    
    fieldsets = (
        ('Resource Info', {
            'fields': (
                'title',
                'description',
                'icon',
            ),
            'description': 'Add downloadable resources like PDFs'
        }),
        ('File Upload', {
            'fields': (
                'file',
                'file_url',
            ),
            'description': 'Upload file OR provide external URL'
        }),
        ('Settings', {
            'fields': (
                'is_featured',
                'order',
                'is_active',
            ),
        }),
    )
    
    readonly_fields = ['download_count']
    
    verbose_name = 'Downloadable Resource'
    verbose_name_plural = 'Downloadable Resources'
