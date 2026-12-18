from django.db import models


class SiteSettings(models.Model):
    brand_name = models.CharField(max_length=80, default="Dara ClayHrt Dnz")
    badge = models.CharField(max_length=60, default="PILOT & PC RENTS")
    tagline = models.CharField(max_length=80, default="Play • Grind • Enjoy")

    class Meta:
        verbose_name_plural = "Site settings"

    def __str__(self):
        return "Website text"


class Contact(models.Model):
    platform = models.CharField(max_length=10, choices=[("facebook", "Facebook"), ("discord", "Discord")])
    name = models.CharField(max_length=100)
    username = models.CharField(max_length=60, blank=True)
    link = models.URLField()
    photo = models.ImageField(upload_to="profiles/", blank=True)
    order = models.PositiveIntegerField(default=0)
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.get_platform_display()}: {self.name}"


class StoredFile(models.Model):
    name = models.CharField(max_length=255, unique=True)
    content_type = models.CharField(max_length=100)
    data = models.BinaryField()

    def __str__(self):
        return self.name
