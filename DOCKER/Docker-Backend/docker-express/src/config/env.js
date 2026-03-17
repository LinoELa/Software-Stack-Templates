import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  API_PREFIX: z.string().trim().min(1).default("/api/v1"),
  REQUEST_BODY_LIMIT: z.string().trim().min(1).default("100kb"),
  CORS_ORIGIN: z.string().trim().min(1).default("*")
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  throw new Error(
    `Invalid environment configuration: ${JSON.stringify(parsedEnv.error.flatten().fieldErrors)}`
  );
}

const data = parsedEnv.data;

export const env = {
  port: data.PORT,
  nodeEnv: data.NODE_ENV,
  apiPrefix: data.API_PREFIX,
  requestBodyLimit: data.REQUEST_BODY_LIMIT,
  corsOrigin: data.CORS_ORIGIN
};

export const isProduction = env.nodeEnv === "production";
