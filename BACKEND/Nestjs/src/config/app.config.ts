import { registerAs } from "@nestjs/config";

export default registerAs("app", () => ({
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  apiPrefix: (process.env.API_PREFIX ?? "api/v1").replace(/^\/+|\/+$/g, ""),
  corsOrigin: process.env.CORS_ORIGIN ?? "*",
  requestBodyLimit: process.env.REQUEST_BODY_LIMIT ?? "100kb"
}));
