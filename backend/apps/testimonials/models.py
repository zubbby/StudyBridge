"""
Testimonials Models - Student stories
"""
from django.db import models
from cloudinary.models import CloudinaryField


class Testimonial(models.Model):
    """Student testimonials and success stories"""
    # Student info
    full_name = models.CharField(max_length=200)
    initials = models.CharField(max_length=3, help_text='e.g., CO for Chidera Okonkwo')
    photo = CloudinaryField('image', null=True, blank=True)
    
    # Journey info
    origin_city = models.CharField(max_length=100, help_text='e.g., Enugu, Lagos')
    destination_city = models.CharField(max_length=100, help_text='e.g., Tokyo, Osaka')
    destination_country = models.CharField(max_length=50, default='Japan')
    year = models.PositiveIntegerField(help_text='Year of journey')
    
    # Content
    quote = models.TextField(help_text='Main testimonial text')
    outcome = models.CharField(max_length=200, help_text='e.g., Now enrolled in Tokyo language school')
    
    # Rating
    rating = models.PositiveIntegerField(
        default=5,
        choices=[(i, f'{i} Stars') for i in range(1, 6)]
    )
    
    # Styling
    color = models.CharField(
        max_length=20,
        choices=[
            ('navy', 'Navy'),
            ('red', 'Red'),
            ('gold', 'Gold'),
            ('green', 'Green'),
            ('purple', 'Purple'),
        ],
        default='navy'
    )
    
    # Display
    is_featured = models.BooleanField(default=False)
    is_deep_dive = models.BooleanField(
        default=False, 
        help_text='Include in "Journey Deep Dive" section'
    )
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-is_featured', 'order', '-created_at']
        verbose_name = 'Testimonial'
        verbose_name_plural = 'Testimonials'
    
    def __str__(self):
        return f"{self.full_name} - {self.origin_city} to {self.destination_city}"
    
    @property
    def location_display(self):
        return f"{self.origin_city} → {self.destination_city} · {self.year}"


class JourneyDeepDive(models.Model):
    """Detailed case studies of student journeys"""
    testimonial = models.OneToOneField(
        Testimonial,
        on_delete=models.CASCADE,
        related_name='deep_dive'
    )
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=200, blank=True)
    
    before_state = models.CharField(
        max_length=200,
        help_text='e.g., Zero Japanese. No plan.'
    )
    after_state = models.CharField(
        max_length=200,
        help_text='e.g., Studying in Tokyo'
    )
    
    is_active = models.BooleanField(default=True)
    
    class Meta:
        verbose_name = 'Journey Deep Dive'
        verbose_name_plural = 'Journey Deep Dives'
    
    def __str__(self):
        return self.title


class JourneyStat(models.Model):
    """Statistics for journey deep dives"""
    journey = models.ForeignKey(
        JourneyDeepDive,
        on_delete=models.CASCADE,
        related_name='stats'
    )
    label = models.CharField(max_length=100)
    value = models.CharField(max_length=100)
    order = models.PositiveIntegerField(default=0)
    
    class Meta:
        ordering = ['order']
        verbose_name = 'Journey Stat'
        verbose_name_plural = 'Journey Stats'
    
    def __str__(self):
        return f"{self.journey.title} - {self.label}"
