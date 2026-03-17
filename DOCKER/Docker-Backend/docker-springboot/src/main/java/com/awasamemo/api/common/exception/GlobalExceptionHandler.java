package com.awasamemo.api.common.exception;

import com.awasamemo.api.common.dto.ApiErrorResponse;
import com.awasamemo.api.common.web.ResponseFactory;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.ConstraintViolationException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.NoHandlerFoundException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger LOGGER = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleResourceNotFound(
        ResourceNotFoundException exception,
        HttpServletRequest request
    ) {
        return buildError(request, HttpStatus.NOT_FOUND, "resource_not_found", exception.getMessage(), null);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleMethodArgumentNotValid(
        MethodArgumentNotValidException exception,
        HttpServletRequest request
    ) {
        Map<String, List<String>> details = exception.getBindingResult()
            .getFieldErrors()
            .stream()
            .collect(Collectors.groupingBy(
                FieldError::getField,
                LinkedHashMap::new,
                Collectors.mapping(FieldError::getDefaultMessage, Collectors.toList())
            ));

        return buildError(request, HttpStatus.BAD_REQUEST, "validation_error", "Validation failed", details);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiErrorResponse> handleConstraintViolation(
        ConstraintViolationException exception,
        HttpServletRequest request
    ) {
        List<Map<String, String>> details = exception.getConstraintViolations()
            .stream()
            .map(this::toConstraintViolationDetail)
            .toList();

        return buildError(request, HttpStatus.BAD_REQUEST, "validation_error", "Validation failed", details);
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ApiErrorResponse> handleArgumentTypeMismatch(
        MethodArgumentTypeMismatchException exception,
        HttpServletRequest request
    ) {
        String message = "Invalid value for parameter '%s'".formatted(exception.getName());
        return buildError(request, HttpStatus.BAD_REQUEST, "invalid_parameter", message, null);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ApiErrorResponse> handleIllegalArgument(
        IllegalArgumentException exception,
        HttpServletRequest request
    ) {
        return buildError(request, HttpStatus.BAD_REQUEST, "invalid_request", exception.getMessage(), null);
    }

    @ExceptionHandler(NoHandlerFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleNoHandlerFound(
        NoHandlerFoundException exception,
        HttpServletRequest request
    ) {
        String message = "Route not found: %s %s".formatted(exception.getHttpMethod(), exception.getRequestURL());
        return buildError(request, HttpStatus.NOT_FOUND, "route_not_found", message, null);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> handleUnexpectedException(
        Exception exception,
        HttpServletRequest request
    ) {
        LOGGER.error("Unhandled server error", exception);
        return buildError(
            request,
            HttpStatus.INTERNAL_SERVER_ERROR,
            "internal_server_error",
            "Internal server error",
            null
        );
    }

    private ResponseEntity<ApiErrorResponse> buildError(
        HttpServletRequest request,
        HttpStatus status,
        String code,
        String message,
        Object details
    ) {
        return ResponseEntity.status(status).body(ResponseFactory.error(request, code, message, details));
    }

    private Map<String, String> toConstraintViolationDetail(ConstraintViolation<?> violation) {
        return Map.of(
            "field", violation.getPropertyPath().toString(),
            "message", violation.getMessage()
        );
    }
}
