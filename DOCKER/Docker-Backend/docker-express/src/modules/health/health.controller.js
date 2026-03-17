import { env } from "../../config/env.js";
import { sendSuccess } from "../../utils/api-response.js";

export function getHealth(_req, res) {
  return sendSuccess(res, {
    data: {
      status: "ok",
      service: "awasamemo-api",
      environment: env.nodeEnv,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime())
    }
  });
}
