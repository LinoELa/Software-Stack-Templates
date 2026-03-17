from rest_framework.response import Response


def success_response(*, request=None, data=None, message=None, meta=None, status_code=200):
    payload = {"success": True}

    if message:
        payload["message"] = message

    if data is not None:
        payload["data"] = data

    response_meta = {}

    if request is not None and hasattr(request, "request_id"):
        response_meta["request_id"] = request.request_id

    if meta:
        response_meta.update(meta)

    if response_meta:
        payload["meta"] = response_meta

    return Response(payload, status=status_code)
