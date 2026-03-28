"""
Navigation Models - Menu structure
"""
from django.db import models


class NavItem(models.Model):
    """Navigation menu items"""
    label = models.CharField(max_length=100)
    href = models.CharField(max_length=200, help_text='URL path e.g., /about, /services')
    
    # Hierarchy
    parent = models.ForeignKey(
        'self',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='children'
    )
    
    # Display
    icon = models.CharField(
        max_length=50,
        blank=True,
        help_text='Lucide icon name (optional)'
    )
    description = models.CharField(
        max_length=200,
        blank=True,
        help_text='Shown in dropdowns'
    )
    
    # Positioning
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    is_highlighted = models.BooleanField(
        default=False,
        help_text='Add visual emphasis (e.g., CTA button style)'
    )
    
    # Visibility
    show_in_main_nav = models.BooleanField(default=True)
    show_in_footer = models.BooleanField(default=False)
    show_in_mobile = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order', 'label']
        verbose_name = 'Navigation Item'
        verbose_name_plural = 'Navigation Items'
    
    def __str__(self):
        if self.parent:
            return f"{self.parent.label} > {self.label}"
        return self.label
    
    @property
    def is_dropdown(self):
        return self.children.filter(is_active=True).exists()
    
    @property
    def full_url(self):
        return self.href
