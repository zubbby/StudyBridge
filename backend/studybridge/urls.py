"""Study Bridge URL Configuration"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('apps.siteconfig.urls')),
    path('api/', include('apps.pages.urls')),
    path('api/', include('apps.services.urls')),
    path('api/', include('apps.universities.urls')),
    path('api/', include('apps.testimonials.urls')),
    path('api/', include('apps.blog.urls')),
    path('api/', include('apps.scholarships.urls')),
    path('api/', include('apps.navigation.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

# Admin site customization
admin.site.site_header = 'Study Bridge Consulting - Admin'
admin.site.site_title = 'Study Bridge CMS'
admin.site.index_title = 'Content Management'
