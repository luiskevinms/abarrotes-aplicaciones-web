from django.urls import path
from . import views

urlpatterns = [
    path("", views.inicio),
    path("punto-venta/", views.punto_venta),
    path("stock/", views.stock),
    path("historial/", views.historial),
]
