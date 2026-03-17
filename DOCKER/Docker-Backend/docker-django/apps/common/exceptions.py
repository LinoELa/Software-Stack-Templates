from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import exception_handler


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    request = context.get("request")
    meta = {}

    if request is not None and hasattr(request, "request_id"):
        meta["request_id"] = request.request_id

    if response is None:
        payload = {
            "success": False,
            "error": {
                "code": "internal_server_error",
                "message": "Internal server error",
            },
        }

        if meta:
            payload["meta"] = meta

        return Response(payload, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    details = None
    message = "Request failed"
    code = "error"
    error_data = response.data

    if isinstance(error_data, dict):
        if "detail" in error_data:
            detail = error_data["detail"]
            message = str(detail)
            code = getattr(detail, "code", "error")
        else:
            message = "Validation failed"
            code = "validation_error"
            details = error_data
    else:
        message = str(error_data)

    payload = {
        "success": False,
        "error": {
            "code": str(code),
            "message": message,
        },
    }

    if details is not None:
        payload["error"]["details"] = details

    if meta:
        payload["meta"] = meta

    response.data = payload
    return response
