from django.urls import path, include

urlpatterns = [
    path("api/", include("tienda.urls")),  # la API (JSON)
    path("", include("web.urls")),         # las paginas web
]
