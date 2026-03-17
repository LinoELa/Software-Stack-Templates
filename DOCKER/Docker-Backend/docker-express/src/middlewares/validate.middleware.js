import { AppError } from "../utils/app-error.js";

export function validate(schema) {
  return function validateRequest(req, _res, next) {
    const result = schema.safeParse({
      body: req.body ?? {},
      params: req.params ?? {},
      query: req.query ?? {}
    });

    if (!result.success) {
      return next(
        new AppError(
          "Validation failed",
          400,
          "VALIDATION_ERROR",
          result.error.flatten()
        )
      );
    }

    req.validated = result.data;
    return next();
  };
}
