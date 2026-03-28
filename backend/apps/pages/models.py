"""
Pages Models - Dynamic page content with sections
"""
from django.db import models
from cloudinary.models import CloudinaryField


class Page(models.Model):
    """Dynamic page model"""
    slug = models.SlugField(unique=True, help_text='URL slug (e.g., about, services)')
    title = models.CharField(max_length=200)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    
    # SEO Fields
    seo_title = models.CharField(max_length=200, blank=True, help_text='Override default title')
    seo_description = models.TextField(blank=True, help_text='Meta description')
    og_image = CloudinaryField('image', null=True, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'title']
        verbose_name = 'Page'
        verbose_name_plural = 'Pages'
    
    def __str__(self):
        return self.title
    
    @property
    def full_url(self):
        return f'/{self.slug}/'


class PageSection(models.Model):
    """Individual sections within a page"""
    SECTION_TYPES = [
        ('hero', 'Hero Section'),
        ('stats', 'Stats Strip'),
        ('content', 'Content Block'),
        ('cards', 'Card Grid'),
        ('timeline', 'Timeline'),
        ('testimonials', 'Testimonials'),
        ('cta', 'Call to Action'),
        ('faq', 'FAQ Section'),
        ('team', 'Team Grid'),
        ('form', 'Contact Form'),
    ]
    
    page = models.ForeignKey(Page, on_delete=models.CASCADE, related_name='sections')
    section_type = models.CharField(max_length=20, choices=SECTION_TYPES)
    title = models.CharField(max_length=200, blank=True)
    subtitle = models.CharField(max_length=200, blank=True)
    content = models.TextField(blank=True)
    
    # Hero specific
    hero_image = CloudinaryField('image', null=True, blank=True)
    hero_badge = models.CharField(max_length=100, blank=True)
    hero_cta_text = models.CharField(max_length=50, blank=True)
    hero_cta_link = models.CharField(max_length=200, blank=True)
    
    # Styling
    background_color = models.CharField(
        max_length=20, 
        blank=True,
        help_text='CSS class or color code'
    )
    accent_color = models.CharField(
        max_length=20,
        blank=True,
        help_text='red, gold, navy for accent colors'
    )
    
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Page Section'
        verbose_name_plural = 'Page Sections'
    
    def __str__(self):
        return f"{self.page.title} - {self.get_section_type_display()}"


class SectionItem(models.Model):
    """Items within a section (cards, timeline steps, etc.)"""
    section = models.ForeignKey(
        PageSection, 
        on_delete=models.CASCADE, 
        related_name='items'
    )
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200, blank=True)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=50, blank=True, help_text='Lucide icon name')
    image = CloudinaryField('image', null=True, blank=True)
    
    # For stats/numbers
    value = models.CharField(max_length=50, blank=True, help_text='e.g., 200+, 98%')
    suffix = models.CharField(max_length=10, blank=True, help_text='+, %')
    
    # For links/CTAs
    link_text = models.CharField(max_length=50, blank=True)
    link_url = models.CharField(max_length=200, blank=True)
    
    # For step-by-step (timeline, process)
    step_number = models.PositiveIntegerField(null=True, blank=True)
    duration = models.CharField(max_length=50, blank=True)
    
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Section Item'
        verbose_name_plural = 'Section Items'
    
    def __str__(self):
        return self.title
