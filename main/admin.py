from django.contrib import admin
from .models import Contact, SiteSettings


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ("name", "platform", "username", "order", "active")
    list_editable = ("order", "active")


@admin.register(SiteSettings)
class SiteAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()
