package com.gww.website.content.service;

import com.gww.website.common.exception.BusinessException;
import com.gww.website.content.dto.ContentRequest;
import com.gww.website.content.entity.ContentRecord;
import com.gww.website.content.mapper.ContentMapper;
import com.gww.website.content.vo.ContentVo;
import com.gww.website.media.service.MediaService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.*;

@Slf4j
@Service
public class ContentService {
  private final ContentMapper mapper;
  private final MediaService media;
  private final ObjectMapper om;
  private final MarkdownService markdown;

  public ContentService(
      ContentMapper mapper, MediaService media, ObjectMapper om, MarkdownService markdown) {
    this.mapper = mapper;
    this.media = media;
    this.om = om;
    this.markdown = markdown;
  }

  public List<ContentVo> list(String kind, int page, int size) {
    checkKind(kind);
    return mapper.list(kind, size, (page - 1) * size).stream().map(this::vo).toList();
  }

  @Cacheable(value = "content:published", key = "#kind")
  public List<ContentVo> published(String kind) {
    checkKind(kind);
    var rows = "faq".equals(kind) ? mapper.publishedFaq() : mapper.published(kind);
    return rows.stream().map(this::vo).toList();
  }

  public ContentVo detail(String kind, String id, boolean publicOnly) {
    checkKind(kind);
    var row = mapper.find(id, kind);
    if (row == null || publicOnly && !"PUBLISHED".equals(row.getStatus()))
      throw new BusinessException(HttpStatus.NOT_FOUND, "内容不存在");
    return vo(row);
  }

  @Transactional(
      propagation = Propagation.REQUIRED,
      isolation = Isolation.READ_COMMITTED,
      rollbackFor = Exception.class)
  @CacheEvict(value = "content:published", allEntries = true)
  public ContentVo save(String kind, String id, ContentRequest dto) {
    checkKind(kind);
    boolean article = "articles".equals(kind);
    boolean faq = "faq".equals(kind);
    // 数据库只有 name/name_en，articles 的"标题"就存在 name 里
    String name = dto.name();
    if (name == null || name.isBlank())
      throw new BusinessException(HttpStatus.BAD_REQUEST,
          faq ? "问题不能为空" : article ? "标题不能为空" : "名称不能为空");
    // 常见问题允许只录入中文；公开英文页由前端回退中文，但回答不可为空。
    if (faq && (dto.description() == null || dto.description().isBlank()))
      throw new BusinessException(HttpStatus.BAD_REQUEST, "回答不能为空");
    if (faq && name.trim().length() > 120)
      throw new BusinessException(HttpStatus.BAD_REQUEST, "问题不能超过120个字符");
    if (!article && !faq && (dto.nameEn() == null || dto.nameEn().isBlank()))
      throw new BusinessException(HttpStatus.BAD_REQUEST, "英文名称不能为空");
    if (dto.imageId() != null) media.publishedUrl(dto.imageId());
    // 更新时记录旧图ID，保存后清理孤儿
    String oldImageId = null;
    var existing = id == null ? null : mapper.find(id, kind);
    if (existing != null) oldImageId = existing.getImageId();
    // 旧客户端未传新字段时保留正文；传空字符串才主动清除。
    String detailMarkdown = dto.detailMarkdown() == null && existing != null
        ? existing.getDetailMarkdown() : markdown.normalize(dto.detailMarkdown());
    String detailMarkdownEn = dto.detailMarkdownEn() == null && existing != null
        ? existing.getDetailMarkdownEn() : markdown.normalize(dto.detailMarkdownEn());
    var row =
        new ContentRecord(
            id == null ? UUID.randomUUID().toString() : id,
            kind,
            name.trim(),
            article
                ? Optional.ofNullable(dto.nameEn()).orElse(existing != null ? existing.getNameEn() : "")
                : Optional.ofNullable(dto.nameEn()).orElse(""),
            Optional.ofNullable(dto.category()).orElse(""),
            Optional.ofNullable(dto.brand()).orElse(""),
            dto.status(),
            Optional.ofNullable(dto.description()).orElse(""),
            Optional.ofNullable(dto.descriptionEn()).orElse(""),
            dto.imageId(),
            toSectionsJson(dto.sections()),
            detailMarkdown,
            detailMarkdownEn);
    if (id == null) mapper.insert(row);
    else if (mapper.update(row) == 0) throw new BusinessException(HttpStatus.NOT_FOUND, "内容不存在");
    // 图片变更时清理旧图（无引用则删除，失败不影响主操作）
    if (oldImageId != null && !oldImageId.equals(dto.imageId())) {
      try {
        media.deleteIfOrphan(oldImageId);
      } catch (Exception ex) {
        log.warn("内容旧图清理失败 kind={} id={} oldImageId={}", kind, row.getId(), oldImageId, ex);
      }
    }
    log.info("内容保存 kind={} id={} status={}", kind, row.getId(), row.getStatus());
    return vo(row);
  }

  @Transactional(
      propagation = Propagation.REQUIRED,
      isolation = Isolation.READ_COMMITTED,
      rollbackFor = Exception.class)
  @CacheEvict(value = "content:published", allEntries = true)
  public void delete(String kind, String id) {
    checkKind(kind);
    // 删除前记录关联的图片ID
    var existing = mapper.find(id, kind);
    String imageId = existing == null ? null : existing.getImageId();
    if (mapper.delete(id, kind) == 0) throw new BusinessException(HttpStatus.NOT_FOUND, "内容不存在");
    // 清理关联图片（无引用则删除，失败不影响主操作）
    if (imageId != null) {
      try {
        media.deleteIfOrphan(imageId);
      } catch (Exception ex) {
        log.warn("内容删除时图片清理失败 kind={} id={} imageId={}", kind, id, imageId, ex);
      }
    }
    log.info("内容删除 kind={} id={}", kind, id);
  }

  private void checkKind(String kind) {
    if (!Set.of("products", "categories", "brands", "articles", "settings", "faq").contains(kind))
      throw new BusinessException(HttpStatus.BAD_REQUEST, "内容类型不支持");
  }

  private ContentVo vo(ContentRecord r) {
    boolean article = "articles".equals(r.getKind());
    return new ContentVo(
        r.getId(),
        r.getKind(),
        article ? r.getName() : null,
        article ? null : r.getName(),
        article ? null : r.getNameEn(),
        r.getCategory(),
        r.getBrand(),
        r.getStatus(),
        r.getDescription(),
        r.getDescriptionEn(),
        r.getImageId(),
        media.publishedUrl(r.getImageId()),
        fromSectionsJson(r.getSections()),
        r.getDetailMarkdown(),
        r.getDetailMarkdownEn());
  }

  private String toSectionsJson(List<ContentRequest.SectionItem> sections) {
    if (sections == null || sections.isEmpty()) return null;
    try {
      return om.writeValueAsString(sections);
    } catch (JsonProcessingException e) {
      throw new BusinessException(HttpStatus.BAD_REQUEST, "产品详情段落格式错误");
    }
  }

  private List<ContentVo.SectionItem> fromSectionsJson(String json) {
    if (json == null || json.isBlank()) return null;
    try {
      return om.readValue(
          json, new TypeReference<List<ContentVo.SectionItem>>() {});
    } catch (JsonProcessingException e) {
      log.warn("sections JSON 解析失败，忽略");
      return null;
    }
  }
}
