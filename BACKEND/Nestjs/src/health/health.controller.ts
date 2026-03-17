import { Controller, Get, Req } from "@nestjs/common";
import { buildSuccessResponse } from "../common/utils/api-response.util";
import { RequestWithRequestId } from "../common/interfaces/request-with-request-id.interface";
import { HealthService } from "./health.service";

@Controller("health")
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  getHealth(@Req() request: RequestWithRequestId) {
    return buildSuccessResponse({
      request,
      data: this.healthService.getStatus()
    });
  }
}
