"""
Services Models
"""
from django.db import models
from cloudinary.models import CloudinaryField


class Service(models.Model):
    """Individual service offerings"""
    ICON_CHOICES = [
        ('BookOpen', 'Book Open'),
        ('FileText', 'File Text'),
        ('Mic', 'Microphone'),
        ('ShieldCheck', 'Shield Check'),
        ('FileCheck', 'File Check'),
        ('Home', 'Home'),
        ('Building', 'Building'),
        ('Users', 'Users'),
        ('Hotel', 'Hotel'),
        ('DoorOpen', 'Door Open'),
        ('GraduationCap', 'Graduation Cap'),
        ('Check', 'Check'),
    ]
    
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    icon = models.CharField(max_length=50, choices=ICON_CHOICES, default='BookOpen')
    
    short_description = models.TextField(help_text='Brief description for cards')
    full_description = models.TextField(help_text='Detailed description')
    
    # Featured service
    is_featured = models.BooleanField(default=False)
    is_popular = models.BooleanField(default=False, help_text='Shows "Most Popular" badge')
    
    # Visual
    image = CloudinaryField('image', null=True, blank=True)
    color = models.CharField(
        max_length=20,
        choices=[
            ('red', 'Red Accent'),
            ('navy', 'Navy Accent'),
            ('gold', 'Gold Accent'),
        ],
        default='navy'
    )
    
    # Pricing/Info
    price_info = models.CharField(max_length=200, blank=True)
    duration_info = models.CharField(max_length=200, blank=True)
    
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Service'
        verbose_name_plural = 'Services'
    
    def __str__(self):
        return self.name


class ServiceFeature(models.Model):
    """Features/benefits of a service"""
    service = models.ForeignKey(
        Service, 
        on_delete=models.CASCADE, 
        related_name='features'
    )
    text = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Service Feature'
        verbose_name_plural = 'Service Features'
    
    def __str__(self):
        return self.text


class ServiceDetail(models.Model):
    """Detailed breakdown (like N5 program structure)"""
    service = models.ForeignKey(
        Service, 
        on_delete=models.CASCADE, 
        related_name='details'
    )
    label = models.CharField(max_length=100)
    hours = models.CharField(max_length=20)
    percent = models.PositiveIntegerField(
        help_text='Progress bar percentage (0-100)'
    )
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Service Detail'
        verbose_name_plural = 'Service Details'
    
    def __str__(self):
        return f"{self.service.name} - {self.label}"
