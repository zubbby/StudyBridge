"""
SiteConfig URLs
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'site-config', views.SiteConfigViewSet)
router.register(r'intake-info', views.IntakeInfoViewSet)
router.register(r'required-documents', views.RequiredDocumentViewSet)
router.register(r'trust-badges', views.TrustBadgeViewSet)

urlpatterns = [
    path('config/', views.public_config, name='public-config'),
    path('', include(router.urls)),
]
