from django.http import Http404, HttpResponse
from django.shortcuts import render
from .models import Contact, SiteSettings, StoredFile


def home(request):
    return render(request, "main/home.html", {
        "site": SiteSettings.objects.first() or SiteSettings(),
        "contacts": Contact.objects.filter(active=True),
    })


def media(request, name):
    f = StoredFile.objects.filter(name=name).first()
    if not f:
        raise Http404
    return HttpResponse(bytes(f.data), content_type=f.content_type, headers={"Cache-Control": "public, max-age=3600"})
