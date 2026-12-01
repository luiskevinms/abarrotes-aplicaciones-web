from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = "kevinkevin"

DEBUG = True

ALLOWED_HOSTS = ["*"]

INSTALLED_APPS = [
    "django.contrib.staticfiles",  # sirve los archivos css y js
    "tienda",  # la API
    "web",     # las paginas web
]

MIDDLEWARE = [
    "django.middleware.common.CommonMiddleware",
]

ROOT_URLCONF = "abarrotes_api.urls"

WSGI_APPLICATION = "abarrotes_api.wsgi.application"

# Busca los html en la carpeta templates/ de cada app
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "APP_DIRS": True,
    }
]

# Los archivos de la carpeta static/ de cada app se sirven en /static/
STATIC_URL = "static/"

# ---------- Base de datos MySQL ----------
# Primero ejecuta base_datos.sql en MySQL Workbench.
# Cambia USER y PASSWORD por los de tu MySQL.
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": "abarrotes",
        "USER": "root",
        "PASSWORD": "theycallmeAlexis24",
        "HOST": "localhost",
        "PORT": "3306",
    }
}


DEFAULT_AUTO_FIELD = "django.db.models.AutoField"
