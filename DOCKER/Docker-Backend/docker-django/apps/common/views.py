from django.conf import settings
from django.utils import timezone
from rest_framework.views import APIView

from apps.common.responses import success_response


class RootView(APIView):
    def get(self, request):
        return success_response(
            request=request,
            data={
                "service": "awasamemo-api-django",
                "healthcheck": "/health/",
                "api_base_url": f"/{settings.API_PREFIX}/",
            },
        )


class HealthCheckView(APIView):
    def get(self, request):
        return success_response(
            request=request,
            data={
                "status": "ok",
                "service": "awasamemo-api-django",
                "timestamp": timezone.now().isoformat(),
            },
        )
