import { INestApplication, RequestMethod, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import helmet from "helmet";
import { json, urlencoded } from "express";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";

export async function setupApp(app: INestApplication) {
  const configService = app.get(ConfigService);
  const apiPrefix = configService.get<string>("app.apiPrefix") ?? "api/v1";
  const corsOrigin = configService.get<string>("app.corsOrigin") ?? "*";
  const requestBodyLimit = configService.get<string>("app.requestBodyLimit") ?? "100kb";

  app.use(helmet());
  app.use(json({ limit: requestBodyLimit }));
  app.use(urlencoded({ extended: true, limit: requestBodyLimit }));
  app.enableCors({
    origin:
      corsOrigin === "*"
        ? true
        : corsOrigin.split(",").map((origin) => origin.trim())
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true
      }
    })
  );

  app.useGlobalFilters(new HttpExceptionFilter());
  app.setGlobalPrefix(apiPrefix, {
    exclude: [{ path: "health", method: RequestMethod.GET }]
  });
}
