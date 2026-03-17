import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandlerMiddleware } from "./middlewares/error-handler.middleware.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { requestContextMiddleware } from "./middlewares/request-context.middleware.js";
import { healthRouter } from "./modules/health/health.routes.js";
import apiRouter from "./routes/index.js";

const app = express();

const corsOrigins =
  env.corsOrigin === "*"
    ? true
    : env.corsOrigin.split(",").map((origin) => origin.trim());

app.disable("x-powered-by");

app.use(requestContextMiddleware);
app.use(helmet());
app.use(cors({ origin: corsOrigins }));
app.use(express.json({ limit: env.requestBodyLimit }));
app.use(express.urlencoded({ extended: false, limit: env.requestBodyLimit }));

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Awasamemo API template is ready",
    data: {
      healthcheck: "/health",
      apiBaseUrl: env.apiPrefix
    }
  });
});

app.use("/health", healthRouter);
app.use(env.apiPrefix, apiRouter);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

export default app;
