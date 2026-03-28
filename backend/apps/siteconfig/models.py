"""
SiteConfig Models - Global site settings
"""
from django.db import models
from cloudinary.models import CloudinaryField


class SiteConfig(models.Model):
    """Global site configuration singleton model"""
    name = models.CharField(max_length=200, default='Study Bridge Consulting')
    legal_name = models.CharField(max_length=200, default='STUDYBRIDGE CONSULTING LTD.')
    tagline = models.CharField(max_length=200, default='Your Gateway to Japan')
    description = models.TextField(default="Nigeria's premier Japan-exclusive study abroad consultancy.")
    url = models.URLField(default='https://www.studybridgeconsulting.com')
    
    # Contact Information
    email_primary = models.EmailField(default='admin@consultstudybridge.com')
    email_secondary = models.EmailField(default='consultstudybridge@gmail.com')
    phone_primary = models.CharField(max_length=20, default='+2348137639651')
    phone_secondary = models.CharField(max_length=20, default='+8190618616606')
    phone_display = models.CharField(max_length=30, default='+234 813 763 9651')
    
    # WhatsApp
    whatsapp_number = models.CharField(max_length=20, default='2348137639651')
    whatsapp_message = models.TextField(
        default='Hello Study Bridge! I am interested in studying in Japan. Can you guide me?'
    )
    
    # Addresses
    address_nigeria = models.TextField(default='No. 5 Nwafor Uruagu, Nnewi, Anambra State, Nigeria')
    address_japan = models.TextField(default='1-3-202 Sakae, Satte City, Saitama Prefecture, Japan')
    
    # Registration
    registration_authority = models.CharField(
        max_length=200, 
        default='Corporate Affairs Commission (CAC), Nigeria'
    )
    registration_number = models.CharField(max_length=50, default='CAC No. 8836399')
    
    # CEO Info
    ceo_name = models.CharField(max_length=200, default='Agbodike Onyekachukwu Richard')
    ceo_title = models.CharField(max_length=100, default='Chief Executive Officer')
    ceo_image = CloudinaryField('image', null=True, blank=True)
    ceo_bio = models.TextField(blank=True)
    
    # Social Media
    instagram_url = models.URLField(blank=True)
    facebook_url = models.URLField(blank=True)
    tiktok_url = models.URLField(blank=True)
    twitter_url = models.URLField(blank=True, null=True)
    
    # SEO Defaults
    default_seo_title = models.CharField(max_length=200, default='Study Bridge Consulting')
    default_seo_description = models.TextField(
        default="Nigeria's premier Japan-exclusive study abroad consultancy."
    )
    default_og_image = CloudinaryField('image', null=True, blank=True)
    
    # Analytics
    google_analytics_id = models.CharField(max_length=50, blank=True)
    
    # Meta
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Site Configuration'
        verbose_name_plural = 'Site Configuration'
    
    def save(self, *args, **kwargs):
        # Ensure only one instance exists
        if not self.pk and SiteConfig.objects.exists():
            raise ValueError('Only one SiteConfig instance allowed')
        super().save(*args, **kwargs)
    
    @classmethod
    def get(cls):
        """Get or create the singleton instance"""
        obj, created = cls.objects.get_or_create(pk=1)
        return obj
    
    def __str__(self):
        return self.name


class IntakeInfo(models.Model):
    """Current intake information"""
    next_intake = models.CharField(max_length=50, default='October 2026')
    application_deadline = models.CharField(max_length=50, default='July 2026')
    preparation_start = models.CharField(
        max_length=100, 
        default='Start Now - N5 and Interview Prep Open'
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Intake Information'
        verbose_name_plural = 'Intake Information'
    
    def __str__(self):
        return f"{self.next_intake} Intake"


class RequiredDocument(models.Model):
    """Required documents for applications"""
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    is_required = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Required Document'
        verbose_name_plural = 'Required Documents'
    
    def __str__(self):
        return self.name


class TrustBadge(models.Model):
    """Trust badges for hero section (e.g., 200+ Students, 98% Satisfaction)"""
    icon = models.CharField(max_length=50, help_text='Lucide icon name')
    value = models.CharField(max_length=20, help_text='e.g., 200+, 98%')
    suffix = models.CharField(max_length=10, blank=True, help_text='e.g., +, %')
    label = models.CharField(max_length=50, help_text='e.g., Students Guided')
    is_verified = models.BooleanField(default=False, help_text='Has this been verified?')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Trust Badge'
        verbose_name_plural = 'Trust Badges'
    
    def __str__(self):
        return f"{self.value}{self.suffix} {self.label}"
