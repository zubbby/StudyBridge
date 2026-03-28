"""
Universities Models - Language schools and institutions
"""
from django.db import models
from cloudinary.models import CloudinaryField


class City(models.Model):
    """Japanese cities where schools are located"""
    name = models.CharField(max_length=100)
    region = models.CharField(max_length=100)
    tagline = models.CharField(max_length=100, blank=True)
    description = models.TextField(blank=True)
    cost_range = models.CharField(max_length=50, blank=True, help_text='e.g., ¥70,000 - ¥110,000')
    is_featured = models.BooleanField(default=False)
    
    # Tags for filtering
    tags = models.JSONField(
        default=list,
        help_text='JSON array of tags like ["Most Affordable", "Fast Growing"]'
    )
    
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        verbose_name_plural = 'Cities'
        ordering = ['order', 'name']
    
    def __str__(self):
        return self.name


class Institution(models.Model):
    """Language schools and universities"""
    INSTITUTION_TYPES = [
        ('language', 'Language School'),
        ('university', 'University'),
        ('vocational', 'Vocational College'),
    ]
    
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    institution_type = models.CharField(max_length=20, choices=INSTITUTION_TYPES, default='language')
    
    city = models.ForeignKey(City, on_delete=models.SET_NULL, null=True, related_name='institutions')
    location_detail = models.CharField(max_length=200, blank=True, help_text='Specific location within city')
    
    description = models.TextField()
    short_description = models.CharField(max_length=300, blank=True)
    
    # Partner status
    is_partner = models.BooleanField(default=False, help_text='Is this a Study Bridge partner?')
    is_primary_partner = models.BooleanField(default=False, help_text='Primary partner gets special highlighting')
    
    # Images
    logo = CloudinaryField('image', null=True, blank=True)
    cover_image = CloudinaryField('image', null=True, blank=True)
    
    # Tags/Features
    tags = models.JSONField(
        default=list,
        help_text='Features like ["April Intake", "COE Support", "Dorm Available"]'
    )
    
    # Costs
    tuition_annual = models.CharField(max_length=100, blank=True)
    enrollment_fee = models.CharField(max_length=100, blank=True)
    
    # Intakes
    has_april_intake = models.BooleanField(default=True)
    has_october_intake = models.BooleanField(default=True)
    
    # Website
    website_url = models.URLField(blank=True)
    
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_primary_partner', '-is_partner', 'order', 'name']
        verbose_name = 'Institution'
        verbose_name_plural = 'Institutions'
    
    def __str__(self):
        return self.name


class Program(models.Model):
    """Programs offered by institutions"""
    institution = models.ForeignKey(
        Institution, 
        on_delete=models.CASCADE, 
        related_name='programs'
    )
    name = models.CharField(max_length=200)
    description = models.TextField()
    duration = models.CharField(max_length=100)
    tuition = models.CharField(max_length=100)
    requirements = models.TextField(blank=True)
    
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"{self.institution.name} - {self.name}"
