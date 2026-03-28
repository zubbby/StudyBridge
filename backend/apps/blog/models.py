"""
Blog Models - Articles and resources
"""
from django.db import models
from cloudinary.models import CloudinaryField


class BlogCategory(models.Model):
    """Blog post categories"""
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    icon = models.CharField(
        max_length=50,
        default='BookOpen',
        help_text='Lucide icon name'
    )
    description = models.TextField(blank=True)
    color = models.CharField(
        max_length=20,
        choices=[
            ('navy', 'Navy'),
            ('red', 'Red'),
            ('gold', 'Gold'),
        ],
        default='navy'
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        verbose_name_plural = 'Blog Categories'
        ordering = ['order', 'name']
    
    def __str__(self):
        return self.name


class BlogPost(models.Model):
    """Blog articles and guides"""
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('published', 'Published'),
        ('archived', 'Archived'),
    ]
    
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    category = models.ForeignKey(
        BlogCategory,
        on_delete=models.SET_NULL,
        null=True,
        related_name='posts'
    )
    
    # Content
    excerpt = models.TextField(
        help_text='Short summary for cards/previews',
        max_length=500
    )
    content = models.TextField(help_text='Full article content (can use Markdown)')
    
    # Meta
    author = models.CharField(max_length=100, default='Study Bridge Team')
    read_time = models.CharField(max_length=20, default='5 min', help_text='e.g., 5 min, 10 min read')
    
    # Images
    featured_image = CloudinaryField('image', null=True, blank=True)
    
    # Tags
    tags = models.JSONField(
        default=list,
        help_text='JSON array of tags'
    )
    
    # Status
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    is_featured = models.BooleanField(default=False)
    
    # SEO
    seo_title = models.CharField(max_length=200, blank=True)
    seo_description = models.TextField(blank=True)
    
    # Dates
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_featured', '-published_at', '-created_at']
        verbose_name = 'Blog Post'
        verbose_name_plural = 'Blog Posts'
    
    def __str__(self):
        return self.title


class ResourceDownload(models.Model):
    """Downloadable resources like PDFs"""
    title = models.CharField(max_length=200)
    description = models.TextField()
    file = CloudinaryField('file', resource_type='raw', null=True, blank=True)
    file_url = models.URLField(blank=True, help_text='External URL if not uploaded')
    
    icon = models.CharField(max_length=50, default='Download')
    is_featured = models.BooleanField(default=False)
    download_count = models.PositiveIntegerField(default=0)
    
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Resource Download'
        verbose_name_plural = 'Resource Downloads'
    
    def __str__(self):
        return self.title
