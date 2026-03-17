package com.awasamemo.api.memo.service;

import com.awasamemo.api.common.dto.PageResult;
import com.awasamemo.api.common.exception.ResourceNotFoundException;
import com.awasamemo.api.memo.dto.CreateMemoRequest;
import com.awasamemo.api.memo.dto.MemoResponse;
import com.awasamemo.api.memo.dto.UpdateMemoRequest;
import com.awasamemo.api.memo.model.Memo;
import com.awasamemo.api.memo.repository.MemoRepository;
import java.time.Instant;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class MemoService {

    private final MemoRepository memoRepository;

    public MemoService(MemoRepository memoRepository) {
        this.memoRepository = memoRepository;
    }

    public PageResult<MemoResponse> getAllMemos(int page, int pageSize, String search) {
        List<MemoResponse> filteredMemos = memoRepository.findAll().stream()
            .filter(memo -> matchesSearch(memo, search))
            .map(this::toResponse)
            .toList();

        long totalItems = filteredMemos.size();
        int totalPages = totalItems == 0 ? 0 : (int) Math.ceil((double) totalItems / pageSize);

        if (totalPages > 0 && page > totalPages) {
            throw new ResourceNotFoundException("Page not found");
        }

        int fromIndex = (page - 1) * pageSize;
        int toIndex = Math.min(fromIndex + pageSize, filteredMemos.size());
        List<MemoResponse> pageData = fromIndex >= filteredMemos.size()
            ? List.of()
            : filteredMemos.subList(fromIndex, toIndex);

        return new PageResult<>(pageData, page, pageSize, totalItems, totalPages);
    }

    public MemoResponse getMemoById(Long id) {
        Memo memo = memoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Memo not found"));

        return toResponse(memo);
    }

    public MemoResponse createMemo(CreateMemoRequest request) {
        Instant now = Instant.now();
        Memo memo = new Memo(
            null,
            normalizeRequired(request.title(), "title"),
            normalizeRequired(request.content(), "content"),
            now,
            now
        );

        return toResponse(memoRepository.save(memo));
    }

    public MemoResponse updateMemo(Long id, UpdateMemoRequest request) {
        Memo existingMemo = memoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Memo not found"));

        String title = request.getTitle() != null
            ? normalizeRequired(request.getTitle(), "title")
            : existingMemo.title();

        String content = request.getContent() != null
            ? normalizeRequired(request.getContent(), "content")
            : existingMemo.content();

        Memo updatedMemo = new Memo(
            existingMemo.id(),
            title,
            content,
            existingMemo.createdAt(),
            Instant.now()
        );

        return toResponse(memoRepository.save(updatedMemo));
    }

    public void deleteMemo(Long id) {
        Memo existingMemo = memoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Memo not found"));

        memoRepository.deleteById(existingMemo.id());
    }

    private boolean matchesSearch(Memo memo, String search) {
        if (!StringUtils.hasText(search)) {
            return true;
        }

        String normalizedSearch = search.trim().toLowerCase(Locale.ROOT);
        String combined = (memo.title() + " " + memo.content()).toLowerCase(Locale.ROOT);
        return combined.contains(normalizedSearch);
    }

    private String normalizeRequired(String value, String fieldName) {
        if (!StringUtils.hasText(value)) {
            throw new IllegalArgumentException(fieldName + " must not be blank");
        }

        return value.trim();
    }

    private MemoResponse toResponse(Memo memo) {
        return new MemoResponse(
            memo.id(),
            memo.title(),
            memo.content(),
            memo.createdAt(),
            memo.updatedAt()
        );
    }
}
