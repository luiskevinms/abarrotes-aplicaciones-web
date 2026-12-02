from django.shortcuts import render

# Estas vistas solo regresan la pagina html.
# Los datos los pide el JavaScript de cada pagina a la API (/api/...).


def inicio(request):
    return render(request, "index.html")


def stock(request):
    return render(request, "stock.html")
