import { Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { setupApp } from "./setup-app";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await setupApp(app);

  const configService = app.get(ConfigService);
  const port = configService.get<number>("app.port") ?? 3000;
  await app.listen(port);

  Logger.log(`Server running on http://localhost:${port}`, "Bootstrap");
}

bootstrap().catch((error: unknown) => {
  Logger.error(
    "Failed to start NestJS application",
    error instanceof Error ? error.stack : String(error),
    "Bootstrap"
  );
  process.exit(1);
});
