"""
Scholarships Models - Financial aid opportunities
"""
from django.db import models
from cloudinary.models import CloudinaryField


class Scholarship(models.Model):
    """Scholarship programs"""
    SCHOLARSHIP_TYPES = [
        ('government', 'Government (MEXT, JASSO)'),
        ('university', 'University-specific'),
        ('private', 'Private/Foundation'),
        ('ngo', 'NGO/Organization'),
    ]
    
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    provider = models.CharField(max_length=200, help_text='e.g., Japanese Government, JASSO')
    
    scholarship_type = models.CharField(
        max_length=20,
        choices=SCHOLARSHIP_TYPES,
        default='government'
    )
    
    # Badge
    badge_text = models.CharField(
        max_length=50,
        blank=True,
        help_text='e.g., Most Prestigious, Full Scholarship'
    )
    badge_color = models.CharField(
        max_length=20,
        choices=[
            ('gold', 'Gold'),
            ('navy', 'Navy'),
            ('red', 'Red'),
        ],
        default='gold'
    )
    
    # Coverage
    is_full_scholarship = models.BooleanField(default=False)
    coverage_details = models.TextField(help_text='What the scholarship covers')
    monthly_stipend = models.CharField(max_length=100, blank=True)
    tuition_coverage = models.CharField(max_length=100, blank=True)
    travel_coverage = models.CharField(max_length=100, blank=True)
    
    # Requirements
    description = models.TextField()
    eligibility = models.TextField()
    requirements = models.JSONField(
        default=list,
        help_text='JSON array of requirement strings'
    )
    
    # Process
    application_process = models.TextField(blank=True)
    selection_process = models.TextField(blank=True)
    timeline = models.TextField(blank=True)
    
    # Links
    official_url = models.URLField(blank=True)
    
    # Media
    logo = CloudinaryField('image', null=True, blank=True)
    
    # Status
    is_featured = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_featured', 'order', 'name']
        verbose_name = 'Scholarship'
        verbose_name_plural = 'Scholarships'
    
    def __str__(self):
        return self.name


class ScholarshipDeadline(models.Model):
    """Application deadlines for scholarships"""
    scholarship = models.ForeignKey(
        Scholarship,
        on_delete=models.CASCADE,
        related_name='deadlines'
    )
    deadline_name = models.CharField(max_length=100, help_text='e.g., Embassy Recommendation')
    deadline_date = models.CharField(max_length=100, help_text='e.g., May 2026')
    notes = models.TextField(blank=True)
    
    class Meta:
        verbose_name = 'Scholarship Deadline'
        verbose_name_plural = 'Scholarship Deadlines'
    
    def __str__(self):
        return f"{self.scholarship.name} - {self.deadline_name}"
