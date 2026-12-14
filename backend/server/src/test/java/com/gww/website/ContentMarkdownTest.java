package com.gww.website;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.gww.website.content.service.MarkdownService;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;

/** Markdown 相关接口测试，使用隔离 H2，不连接本地或生产 MySQL。 */
@SpringBootTest(properties =
    "spring.datasource.url=jdbc:h2:mem:content-markdown;MODE=MySQL;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ContentMarkdownTest {
  private static final String IMPORT_URL = "/api/admin/content/markdown/import";
  private static final String MARKDOWN = "## 技术参数\n\n| 项目 | 数值 |\n| --- | --- |\n| 密度 | 1.05 |";
  @Autowired MockMvc mvc;
  @Autowired ObjectMapper json;
  @Autowired JdbcTemplate jdbc;

  @Test
  void importRequiresAdminAndCsrf() throws Exception {
    var file = file("parameters.md", MARKDOWN.getBytes(StandardCharsets.UTF_8));
    mvc.perform(multipart(IMPORT_URL).file(file).with(csrf()))
        .andExpect(status().isUnauthorized());
    mvc.perform(multipart(IMPORT_URL).file(file).with(user("admin").roles("ADMIN")))
        .andExpect(status().isForbidden());
    mvc.perform(multipart(IMPORT_URL).file(file).with(csrf()).with(user("guest").roles("USER")))
        .andExpect(status().isForbidden());
  }

  @Test
  void utf8BomIsRemovedAndImportDoesNotSave() throws Exception {
    int before = jdbc.queryForObject("SELECT COUNT(*) FROM content_record", Integer.class);
    upload(file("parameters.MD", ("\uFEFF" + MARKDOWN).getBytes(StandardCharsets.UTF_8)))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.data.detailMarkdown").value(MARKDOWN));
    assertEquals(before, jdbc.queryForObject("SELECT COUNT(*) FROM content_record", Integer.class));
  }

  @Test
  void invalidFilesAreRejected() throws Exception {
    upload(file("parameters.txt", MARKDOWN.getBytes(StandardCharsets.UTF_8)))
        .andExpect(status().isBadRequest());
    upload(file("empty.md", new byte[0])).andExpect(status().isBadRequest());
    upload(file("blank.md", " \n".getBytes(StandardCharsets.UTF_8)))
        .andExpect(status().isBadRequest());
    upload(file("invalid.md", new byte[] {(byte) 0xc3, 0x28}))
        .andExpect(status().isBadRequest());
    upload(file("binary.md", new byte[] {'a', 0, 'b'}))
        .andExpect(status().isBadRequest());
    upload(file("large.md", new byte[MarkdownService.MAX_FILE_BYTES + 1]))
        .andExpect(status().isPayloadTooLarge());
    upload(file("long.md", "a".repeat(MarkdownService.MAX_CHARACTERS + 1)
        .getBytes(StandardCharsets.UTF_8))).andExpect(status().isBadRequest());
    mvc.perform(multipart(IMPORT_URL).with(csrf()).with(user("admin").roles("ADMIN")))
        .andExpect(status().isBadRequest());
  }

  @Test
  void markdownRoundTripsAndOldClientsPreserveIt() throws Exception {
    var body = body("PUBLISHED");
    body.put("detailMarkdown", MARKDOWN);
    body.put("sections", java.util.List.of(Map.of("title", "旧标题", "body", "旧段落")));
    String result = save(null, body).andExpect(status().isOk())
        .andExpect(jsonPath("$.data.detailMarkdown").value(MARKDOWN))
        .andReturn().getResponse().getContentAsString();
    String id = json.readTree(result).path("data").path("id").asText();
    assertEquals(MARKDOWN, jdbc.queryForObject(
        "SELECT detail_markdown FROM content_record WHERE id=?", String.class, id));
    mvc.perform(get("/api/public/content/products/" + id))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.data.detailMarkdown").value(MARKDOWN));
    mvc.perform(get("/api/admin/content/products").with(user("admin").roles("ADMIN")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.data[?(@.id == '" + id + "')].detailMarkdown")
            .value(org.hamcrest.Matchers.hasItem(MARKDOWN)));
    mvc.perform(get("/api/public/content/products"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.data[*].detailMarkdown").isEmpty());
    body.remove("detailMarkdown");
    save(id, body).andExpect(status().isOk())
        .andExpect(jsonPath("$.data.detailMarkdown").value(MARKDOWN));
    body.put("detailMarkdown", "");
    save(id, body).andExpect(status().isOk())
        .andExpect(jsonPath("$.data.detailMarkdown").value(""))
        .andExpect(jsonPath("$.data.sections[0].body").value("旧段落"));
    mvc.perform(delete("/api/admin/content/products/" + id)
        .with(user("admin").roles("ADMIN")).with(csrf())).andExpect(status().isOk());
  }

  @Test
  void draftRemainsPrivateAndPastedContentIsValidated() throws Exception {
    var body = body("DRAFT");
    body.put("detailMarkdown", MARKDOWN);
    String result = save(null, body).andExpect(status().isOk())
        .andReturn().getResponse().getContentAsString();
    String id = json.readTree(result).path("data").path("id").asText();
    mvc.perform(get("/api/public/content/products/" + id)).andExpect(status().isNotFound());
    body.put("detailMarkdown", "a".repeat(MarkdownService.MAX_CHARACTERS + 1));
    save(id, body).andExpect(status().isBadRequest());
    body.put("detailMarkdown", "a\0b");
    save(id, body).andExpect(status().isBadRequest());
    body.put("detailMarkdown", "\uFEFF" + MARKDOWN);
    save(id, body).andExpect(status().isOk())
        .andExpect(jsonPath("$.data.detailMarkdown").value(MARKDOWN));
    mvc.perform(delete("/api/admin/content/products/" + id)
        .with(user("admin").roles("ADMIN")).with(csrf())).andExpect(status().isOk());
  }

  private Map<String, Object> body(String status) {
    var body = new HashMap<String, Object>();
    body.put("name", "测试型号");
    body.put("nameEn", "Test model");
    body.put("status", status);
    return body;
  }

  private MockMultipartFile file(String name, byte[] bytes) {
    return new MockMultipartFile("file", name, "text/markdown", bytes);
  }

  private ResultActions upload(MockMultipartFile file) throws Exception {
    return mvc.perform(multipart(IMPORT_URL).file(file)
        .with(user("admin").roles("ADMIN")).with(csrf()));
  }

  private ResultActions save(String id, Map<String, Object> body) throws Exception {
    var request = id == null ? post("/api/admin/content/products")
        : put("/api/admin/content/products/" + id);
    return mvc.perform(request.with(user("admin").roles("ADMIN")).with(csrf())
        .contentType(MediaType.APPLICATION_JSON).content(json.writeValueAsString(body)));
  }
}
