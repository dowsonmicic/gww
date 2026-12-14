package com.gww.website.content.controller;

import com.gww.website.common.vo.Result;
import com.gww.website.content.service.MarkdownService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Schema;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/** 复用后台管理员权限与 CSRF 保护，文件读取后由内容保存接口统一入库。 */
@RestController
public class MarkdownController {
  private final MarkdownService service;

  public MarkdownController(MarkdownService service) {
    this.service = service;
  }

  @PostMapping(value = "/api/admin/content/markdown/import",
      consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @Operation(summary = "读取 UTF-8 Markdown 文件，返回正文供编辑，不直接保存")
  public Result<MarkdownImportVo> importMarkdown(@RequestPart("file") MultipartFile file) {
    return Result.ok(new MarkdownImportVo(service.read(file)));
  }

  @Schema(description = "Markdown 文件读取结果")
  public record MarkdownImportVo(
      @Schema(description = "各语言共用的 Markdown 详情正文") String detailMarkdown) {}
}
