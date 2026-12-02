from django.shortcuts import render

# Estas vistas solo regresan la pagina html.
# Los datos los pide el JavaScript de cada pagina a la API (/api/...).
# ...


def inicio(request):
    return render(request, "index.html")


def punto_venta(request):
    return render(request, "punto_venta.html")


def stock(request):
    return render(request, "stock.html")


def historial(request):
    return render(request, "historial.html")
