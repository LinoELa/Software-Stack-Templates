package com.awasamemo.api.common.web;

import com.awasamemo.api.common.dto.ApiResponse;
import jakarta.servlet.http.HttpServletRequest;
import java.time.Instant;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getHealth(HttpServletRequest request) {
        Map<String, Object> data = Map.of(
            "status", "ok",
            "service", "awasamemo-api-spring",
            "timestamp", Instant.now().toString()
        );

        return ResponseEntityWrapper.ok(ResponseFactory.success(request, data, null, null));
    }
}
