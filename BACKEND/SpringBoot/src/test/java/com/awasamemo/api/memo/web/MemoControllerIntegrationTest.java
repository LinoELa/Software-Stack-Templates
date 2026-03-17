package com.awasamemo.api.memo.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.BEFORE_EACH_TEST_METHOD)
class MemoControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldSupportTheMemoCrudFlow() throws Exception {
        String createPayload = objectMapper.writeValueAsString(
            Map.of("title", "Primer memo", "content", "Contenido inicial")
        );

        String createResponse = mockMvc.perform(
                post("/api/v1/memos")
                    .contentType("application/json")
                    .content(createPayload)
            )
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.success").value(true))
            .andExpect(jsonPath("$.data.title").value("Primer memo"))
            .andReturn()
            .getResponse()
            .getContentAsString();

        Long memoId = objectMapper.readTree(createResponse).path("data").path("id").asLong();

        mockMvc.perform(get("/api/v1/memos"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.length()").value(1))
            .andExpect(jsonPath("$.meta.totalItems").value(1));

        String updatePayload = objectMapper.writeValueAsString(
            Map.of("content", "Contenido actualizado")
        );

        mockMvc.perform(
                patch("/api/v1/memos/{id}", memoId)
                    .contentType("application/json")
                    .content(updatePayload)
            )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.content").value("Contenido actualizado"));

        mockMvc.perform(delete("/api/v1/memos/{id}", memoId))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.message").value("Memo deleted successfully"));

        mockMvc.perform(get("/api/v1/memos/{id}", memoId))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.success").value(false))
            .andExpect(jsonPath("$.error.code").value("resource_not_found"));
    }

    @Test
    void shouldReturnStandardValidationErrors() throws Exception {
        String invalidPayload = objectMapper.writeValueAsString(
            Map.of("title", "", "content", "")
        );

        mockMvc.perform(
                post("/api/v1/memos")
                    .contentType("application/json")
                    .content(invalidPayload)
            )
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.success").value(false))
            .andExpect(jsonPath("$.error.code").value("validation_error"));
    }
}
