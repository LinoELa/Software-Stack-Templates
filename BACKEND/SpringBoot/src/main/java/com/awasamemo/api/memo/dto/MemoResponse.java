package com.awasamemo.api.memo.dto;

import java.time.Instant;

public record MemoResponse(
    Long id,
    String title,
    String content,
    Instant createdAt,
    Instant updatedAt
) {
}
