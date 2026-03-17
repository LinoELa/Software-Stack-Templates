package com.awasamemo.api.memo.dto;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import org.springframework.util.StringUtils;

public class UpdateMemoRequest {

    @Size(max = 120, message = "title must be at most 120 characters")
    @Pattern(regexp = ".*\\S.*", message = "title must not be blank")
    private String title;

    @Size(max = 5000, message = "content must be at most 5000 characters")
    @Pattern(regexp = ".*\\S.*", message = "content must not be blank")
    private String content;

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    @AssertTrue(message = "At least one field must be provided")
    public boolean isAnyFieldProvided() {
        return StringUtils.hasText(title) || StringUtils.hasText(content);
    }
}
