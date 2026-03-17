import { RequestWithRequestId } from "../interfaces/request-with-request-id.interface";

type ApiMeta = Record<string, unknown>;

interface BuildSuccessResponseOptions<T> {
  request?: RequestWithRequestId;
  data?: T;
  message?: string;
  meta?: ApiMeta;
}

export function buildSuccessResponse<T>({
  request,
  data,
  message,
  meta
}: BuildSuccessResponseOptions<T>) {
  const response: Record<string, unknown> = {
    success: true
  };

  if (message) {
    response.message = message;
  }

  if (data !== undefined) {
    response.data = data;
  }

  const responseMeta: ApiMeta = { ...(meta ?? {}) };

  if (request?.requestId) {
    responseMeta.requestId = request.requestId;
  }

  if (Object.keys(responseMeta).length > 0) {
    response.meta = responseMeta;
  }

  return response;
}
