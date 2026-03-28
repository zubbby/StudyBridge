"""
Navigation Views
"""
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import NavItem
from .serializers import NavItemSerializer


@api_view(['GET'])
def nav_menu(request):
    """Get full navigation menu"""
    # Get top-level items only (no parent)
    main_items = NavItem.objects.filter(
        parent=None,
        is_active=True,
        show_in_main_nav=True
    ).order_by('order')
    
    footer_items = NavItem.objects.filter(
        parent=None,
        is_active=True,
        show_in_footer=True
    ).order_by('order')
    
    data = {
        'main': NavItemSerializer(main_items, many=True).data,
        'footer': NavItemSerializer(footer_items, many=True).data,
    }
    
    return Response(data)
