from django.conf import settings
from django.contrib import admin
from django.urls import include, path

from apps.common.views import HealthCheckView, RootView

urlpatterns = [
    path("", RootView.as_view(), name="root"),
    path("admin/", admin.site.urls),
    path("health/", HealthCheckView.as_view(), name="health"),
    path(f"{settings.API_PREFIX}/", include("apps.memos.urls")),
]
