package com.awasamemo.api.common.web;

import com.awasamemo.api.common.dto.ApiResponse;
import com.awasamemo.api.config.ApiProperties;
import jakarta.servlet.http.HttpServletRequest;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RootController {

    private final ApiProperties apiProperties;

    public RootController(ApiProperties apiProperties) {
        this.apiProperties = apiProperties;
    }

    @GetMapping("/")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getRoot(HttpServletRequest request) {
        String apiPrefix = normalizePrefix(apiProperties.getApiPrefix());
        Map<String, Object> data = Map.of(
            "service", "awasamemo-api-spring",
            "healthcheck", "/health",
            "actuator", "/actuator/health",
            "apiBaseUrl", apiPrefix
        );

        return ResponseEntityWrapper.ok(
            ResponseFactory.success(request, data, "Awasamemo API template is ready", null)
        );
    }

    private String normalizePrefix(String value) {
        if (value == null || value.isBlank()) {
            return "/api/v1";
        }

        return value.startsWith("/") ? value : "/" + value;
    }
}
