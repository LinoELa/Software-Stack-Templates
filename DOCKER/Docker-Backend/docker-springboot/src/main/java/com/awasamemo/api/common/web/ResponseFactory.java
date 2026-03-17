package com.awasamemo.api.common.web;

import com.awasamemo.api.common.dto.ApiError;
import com.awasamemo.api.common.dto.ApiErrorResponse;
import com.awasamemo.api.common.dto.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import java.util.LinkedHashMap;
import java.util.Map;

public final class ResponseFactory {

    private ResponseFactory() {
    }

    public static <T> ApiResponse<T> success(
        HttpServletRequest request,
        T data,
        String message,
        Map<String, Object> meta
    ) {
        return new ApiResponse<>(true, message, data, buildMeta(request, meta));
    }

    public static ApiErrorResponse error(
        HttpServletRequest request,
        String code,
        String message,
        Object details
    ) {
        return new ApiErrorResponse(
            false,
            new ApiError(code, message, details),
            buildMeta(request, null)
        );
    }

    private static Map<String, Object> buildMeta(HttpServletRequest request, Map<String, Object> meta) {
        LinkedHashMap<String, Object> responseMeta = new LinkedHashMap<>();
        Object requestId = request.getAttribute(RequestIdFilter.REQUEST_ID_ATTRIBUTE);

        if (requestId instanceof String value && !value.isBlank()) {
            responseMeta.put("requestId", value);
        }

        if (meta != null && !meta.isEmpty()) {
            responseMeta.putAll(meta);
        }

        return responseMeta.isEmpty() ? null : responseMeta;
    }
}
