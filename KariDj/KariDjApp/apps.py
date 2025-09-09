# KariDjApp/apps.py
from django.apps import AppConfig

class KariDjAppConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'KariDjApp'

    def ready(self):
        import KariDjApp.signals  
