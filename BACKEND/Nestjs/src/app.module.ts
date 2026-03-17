import { MiddlewareConsumer, Module, NestModule, RequestMethod } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import appConfig from "./config/app.config";
import { validateEnv } from "./config/env.validation";
import { HealthModule } from "./health/health.module";
import { MemosModule } from "./memos/memos.module";
import { RequestIdMiddleware } from "./common/middleware/request-id.middleware";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: ".env",
      load: [appConfig],
      validate: validateEnv
    }),
    HealthModule,
    MemosModule
  ]
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes({
      path: "*",
      method: RequestMethod.ALL
    });
  }
}
