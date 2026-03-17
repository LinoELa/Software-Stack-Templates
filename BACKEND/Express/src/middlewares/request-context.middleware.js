import { randomUUID } from "node:crypto";
import { logger } from "../config/logger.js";

export function requestContextMiddleware(req, res, next) {
  const requestId = req.get("x-request-id") || randomUUID();
  const startTime = process.hrtime.bigint();

  req.requestId = requestId;
  res.setHeader("x-request-id", requestId);

  res.on("finish", () => {
    const durationMs = Number(process.hrtime.bigint() - startTime) / 1_000_000;

    logger.info("HTTP request completed", {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Number(durationMs.toFixed(2))
    });
  });

  next();
}
