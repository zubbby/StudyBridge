"""
Navigation Serializers
"""
from rest_framework import serializers
from .models import NavItem


class NavItemSerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()
    is_dropdown = serializers.BooleanField(read_only=True)
    
    class Meta:
        model = NavItem
        fields = [
            'label', 'href', 'icon', 'description',
            'order', 'is_highlighted', 'is_dropdown',
            'children'
        ]
    
    def get_children(self, obj):
        if obj.is_dropdown:
            children = obj.children.filter(is_active=True, show_in_main_nav=True)
            return NavItemSerializer(children, many=True).data
        return []


class NavMenuSerializer(serializers.Serializer):
    """Full navigation menu structure"""
    main = NavItemSerializer(many=True)
    footer = NavItemSerializer(many=True)
