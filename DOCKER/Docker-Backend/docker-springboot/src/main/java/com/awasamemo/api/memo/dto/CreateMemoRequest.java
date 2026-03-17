package com.awasamemo.api.memo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateMemoRequest(
    @NotBlank(message = "title is required")
    @Size(max = 120, message = "title must be at most 120 characters")
    String title,

    @NotBlank(message = "content is required")
    @Size(max = 5000, message = "content must be at most 5000 characters")
    String content
) {
}
