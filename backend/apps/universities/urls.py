"""
Universities URLs
"""
from django.urls import path
from . import views

urlpatterns = [
    path('cities/', views.CityListView.as_view(), name='city-list'),
    path('institutions/', views.InstitutionListView.as_view(), name='institution-list'),
    path('institutions/<str:slug>/', views.InstitutionDetailView.as_view(), name='institution-detail'),
]
