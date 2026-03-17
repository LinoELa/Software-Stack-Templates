import { Injectable, NestMiddleware } from "@nestjs/common";
import { randomUUID } from "crypto";
import { NextFunction, Response } from "express";
import { RequestWithRequestId } from "../interfaces/request-with-request-id.interface";

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(request: RequestWithRequestId, response: Response, next: NextFunction) {
    const requestId = request.header("x-request-id") ?? randomUUID();

    request.requestId = requestId;
    response.setHeader("x-request-id", requestId);

    next();
  }
}
