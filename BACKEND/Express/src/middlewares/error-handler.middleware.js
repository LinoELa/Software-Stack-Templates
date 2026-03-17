import { isProduction } from "../config/env.js";
import { logger } from "../config/logger.js";

export function errorHandlerMiddleware(err, req, res, _next) {
  const statusCode = err.statusCode ?? 500;
  const code = err.code ?? "INTERNAL_SERVER_ERROR";
  const message = err.message ?? "Internal server error";

  if (statusCode >= 500) {
    logger.error("Unhandled application error", {
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      error: err
    });
  } else {
    logger.warn("Handled application error", {
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode,
      code,
      message
    });
  }

  const errorPayload = {
    code,
    message
  };

  if (err.details) {
    errorPayload.details = err.details;
  }

  if (!isProduction && err.stack) {
    errorPayload.stack = err.stack;
  }

  return res.status(statusCode).json({
    success: false,
    error: errorPayload,
    meta: {
      requestId: req.requestId
    }
  });
}
