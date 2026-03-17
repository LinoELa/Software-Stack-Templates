import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import app from "./app.js";

const server = app.listen(env.port, () => {
  logger.info("HTTP server started", {
    port: env.port,
    environment: env.nodeEnv
  });
});

function shutdown(signal) {
  logger.info("Shutdown signal received", { signal });

  server.close((error) => {
    if (error) {
      logger.error("Error while closing the HTTP server", { error });
      process.exit(1);
    }

    logger.info("HTTP server closed");
    process.exit(0);
  });

  setTimeout(() => {
    logger.warn("Forcing process exit after shutdown timeout");
    process.exit(1);
  }, 10_000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("unhandledRejection", (error) => {
  logger.error("Unhandled promise rejection", { error });
});

process.on("uncaughtException", (error) => {
  logger.error("Uncaught exception", { error });
  process.exit(1);
});
