package com.awasamemo.api.common.dto;

import java.util.List;

public record PageResult<T>(
    List<T> data,
    int page,
    int pageSize,
    long totalItems,
    int totalPages
) {
}
