package com.awasamemo.api.memo.model;

import java.time.Instant;

public record Memo(
    Long id,
    String title,
    String content,
    Instant createdAt,
    Instant updatedAt
) {
}
