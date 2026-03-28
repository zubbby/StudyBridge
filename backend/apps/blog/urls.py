"""
Blog URLs
"""
from django.urls import path
from . import views

urlpatterns = [
    path('blog/categories/', views.BlogCategoryListView.as_view(), name='blog-category-list'),
    path('blog/posts/', views.BlogPostListView.as_view(), name='blog-post-list'),
    path('blog/posts/featured/', views.FeaturedPostView.as_view(), name='blog-post-featured'),
    path('blog/posts/<str:slug>/', views.BlogPostDetailView.as_view(), name='blog-post-detail'),
    path('blog/resources/', views.ResourceDownloadListView.as_view(), name='blog-resources'),
]
