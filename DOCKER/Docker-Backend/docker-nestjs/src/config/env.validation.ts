type RawEnv = Record<string, unknown>;

function asString(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function asPort(value: unknown, fallback: number) {
  const parsed = Number(value);

  if (Number.isInteger(parsed) && parsed > 0 && parsed <= 65535) {
    return parsed;
  }

  return fallback;
}

export function validateEnv(config: RawEnv) {
  const normalizedConfig = {
    ...config,
    PORT: asPort(config.PORT, 3000),
    NODE_ENV: asString(config.NODE_ENV, "development"),
    API_PREFIX: asString(config.API_PREFIX, "api/v1").replace(/^\/+|\/+$/g, ""),
    CORS_ORIGIN: asString(config.CORS_ORIGIN, "*"),
    REQUEST_BODY_LIMIT: asString(config.REQUEST_BODY_LIMIT, "100kb")
  };

  const allowedNodeEnvs = new Set(["development", "test", "production"]);
  const errors: string[] = [];

  if (!allowedNodeEnvs.has(normalizedConfig.NODE_ENV)) {
    errors.push("NODE_ENV must be one of: development, test, production");
  }

  if (!normalizedConfig.API_PREFIX) {
    errors.push("API_PREFIX cannot be empty");
  }

  if (!normalizedConfig.REQUEST_BODY_LIMIT) {
    errors.push("REQUEST_BODY_LIMIT cannot be empty");
  }

  if (!normalizedConfig.CORS_ORIGIN) {
    errors.push("CORS_ORIGIN cannot be empty");
  }

  if (errors.length > 0) {
    throw new Error(`Invalid environment configuration: ${errors.join("; ")}`);
  }

  return normalizedConfig;
}
