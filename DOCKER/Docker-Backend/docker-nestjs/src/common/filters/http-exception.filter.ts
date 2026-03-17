import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger
} from "@nestjs/common";
import { Response } from "express";
import { RequestWithRequestId } from "../interfaces/request-with-request-id.interface";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const httpContext = host.switchToHttp();
    const request = httpContext.getRequest<RequestWithRequestId>();
    const response = httpContext.getResponse<Response>();
    const statusCode =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let code = "internal_server_error";
    let message = "Internal server error";
    let details: unknown;

    if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === "string") {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === "object" && exceptionResponse !== null) {
        const responseBody = exceptionResponse as Record<string, unknown>;
        const rawMessage = responseBody.message;

        if (Array.isArray(rawMessage)) {
          message = "Validation failed";
          details = rawMessage;
        } else if (typeof rawMessage === "string") {
          message = rawMessage;
        }

        if (typeof responseBody.error === "string") {
          code = responseBody.error.toLowerCase().replace(/\s+/g, "_");
        } else if (statusCode >= 400 && statusCode < 500) {
          code = "request_error";
        }
      }
    } else {
      this.logger.error("Unhandled exception", exception);
    }

    response.status(statusCode).json({
      success: false,
      error: {
        code,
        message,
        ...(details ? { details } : {})
      },
      ...(request.requestId
        ? {
            meta: {
              requestId: request.requestId
            }
          }
        : {})
    });
  }
}
