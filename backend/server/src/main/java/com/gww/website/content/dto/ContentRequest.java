package com.gww.website.content.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

/** 描述按纯文本处理，前端不得未经清洗使用v-html。 */
@Schema(description = "内容编辑参数")
public record ContentRequest(
    @Size(max = 180) String name,
    @Size(max = 180) String nameEn,
    @Size(max = 80) String category,
    @Size(max = 80) String brand,
    @NotBlank @Pattern(regexp = "DRAFT|PUBLISHED|ARCHIVED") String status,
    @Schema(description = "内容，纯文本，选填") @Size(max = 20000) String description,
    @Schema(description = "英文内容，选填") @Size(max = 20000) String descriptionEn,
    @Pattern(regexp = "[0-9a-fA-F-]{36}") String imageId,
    @Schema(description = "产品详情结构化分段，可选")
    java.util.List<SectionItem> sections,
    @Schema(description = "各语言共用的 Markdown 详情，最多20万字符；空字符串清除，省略保留原值")
    @Size(max = 200000) String detailMarkdown,
    @Schema(description = "英文 Markdown 详情，选填，最多20万字符；空字符串清除，省略保留原值；为空时英文页回退使用 detailMarkdown")
    @Size(max = 200000) String detailMarkdownEn) {

  @Schema(description = "一段：中/英标题 + 中/英正文")
  public record SectionItem(
      @Size(max = 200) String title,
      @Size(max = 200) String titleEn,
      @Size(max = 10000) String body,
      @Size(max = 10000) String bodyEn) {}
}
