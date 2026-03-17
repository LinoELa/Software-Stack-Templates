package com.awasamemo.api.memo.web;

import com.awasamemo.api.common.dto.ApiResponse;
import com.awasamemo.api.common.dto.PageResult;
import com.awasamemo.api.common.web.ResponseEntityWrapper;
import com.awasamemo.api.common.web.ResponseFactory;
import com.awasamemo.api.memo.dto.CreateMemoRequest;
import com.awasamemo.api.memo.dto.MemoResponse;
import com.awasamemo.api.memo.dto.UpdateMemoRequest;
import com.awasamemo.api.memo.service.MemoService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Validated
@RequestMapping("${app.api-prefix:/api/v1}/memos")
public class MemoController {

    private final MemoService memoService;

    public MemoController(MemoService memoService) {
        this.memoService = memoService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<MemoResponse>>> getAllMemos(
        @RequestParam(defaultValue = "1") @Min(value = 1, message = "page must be greater than 0") int page,
        @RequestParam(defaultValue = "10")
        @Min(value = 1, message = "pageSize must be greater than 0")
        @Max(value = 100, message = "pageSize must be less than or equal to 100") int pageSize,
        @RequestParam(required = false) String search,
        HttpServletRequest request
    ) {
        PageResult<MemoResponse> result = memoService.getAllMemos(page, pageSize, search);

        return ResponseEntityWrapper.ok(
            ResponseFactory.success(
                request,
                result.data(),
                null,
                Map.of(
                    "page", result.page(),
                    "pageSize", result.pageSize(),
                    "totalItems", result.totalItems(),
                    "totalPages", result.totalPages()
                )
            )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<MemoResponse>> getMemoById(
        @PathVariable Long id,
        HttpServletRequest request
    ) {
        return ResponseEntityWrapper.ok(
            ResponseFactory.success(request, memoService.getMemoById(id), null, null)
        );
    }

    @PostMapping
    public ResponseEntity<ApiResponse<MemoResponse>> createMemo(
        @Valid @RequestBody CreateMemoRequest createMemoRequest,
        HttpServletRequest request
    ) {
        return ResponseEntityWrapper.created(
            ResponseFactory.success(
                request,
                memoService.createMemo(createMemoRequest),
                "Memo created successfully",
                null
            )
        );
    }

    @PatchMapping("/{id}")
    public ResponseEntity<ApiResponse<MemoResponse>> updateMemo(
        @PathVariable Long id,
        @Valid @RequestBody UpdateMemoRequest updateMemoRequest,
        HttpServletRequest request
    ) {
        return ResponseEntityWrapper.ok(
            ResponseFactory.success(
                request,
                memoService.updateMemo(id, updateMemoRequest),
                "Memo updated successfully",
                null
            )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMemo(
        @PathVariable Long id,
        HttpServletRequest request
    ) {
        memoService.deleteMemo(id);

        return ResponseEntityWrapper.ok(
            ResponseFactory.<Void>success(request, null, "Memo deleted successfully", null)
        );
    }
}
