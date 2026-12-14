package com.gww.website.content.service;

import com.gww.website.common.exception.BusinessException;
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/** Markdown 仅作为正文存储，不保留文件，不在后端执行或解析其中的 HTML。 */
@Slf4j
@Service
public class MarkdownService {
  public static final int MAX_CHARACTERS = 200000;
  public static final int MAX_FILE_BYTES = 800000;

  /**
   * 按严格 UTF-8 读取上传文件，返回可继续编辑的正文，不执行数据库保存。
   * 文件支持 UTF-8 BOM；拒绝非法编码、空文件、NUL 字符和超限内容。
   */
  public String read(MultipartFile file) {
    String name = file.getOriginalFilename();
    if (name == null || !name.toLowerCase(Locale.ROOT).endsWith(".md"))
      throw new BusinessException(HttpStatus.BAD_REQUEST, "仅支持上传 .md 文件");
    if (file.isEmpty())
      throw new BusinessException(HttpStatus.BAD_REQUEST, "Markdown 文件不能为空");
    if (file.getSize() > MAX_FILE_BYTES)
      throw new BusinessException(HttpStatus.PAYLOAD_TOO_LARGE, "Markdown 文件不能超过800000字节");
    try (var input = file.getInputStream()) {
      // 有界读取，避免异常上传流绕过文件大小限制。
      byte[] bytes = input.readNBytes(MAX_FILE_BYTES + 1);
      if (bytes.length > MAX_FILE_BYTES)
        throw new BusinessException(HttpStatus.PAYLOAD_TOO_LARGE, "Markdown 文件不能超过800000字节");
      String text = StandardCharsets.UTF_8.newDecoder()
          .onMalformedInput(CodingErrorAction.REPORT)
          .onUnmappableCharacter(CodingErrorAction.REPORT)
          .decode(ByteBuffer.wrap(bytes)).toString();
      text = normalize(text);
      if (text.isBlank())
        throw new BusinessException(HttpStatus.BAD_REQUEST, "Markdown 正文不能为空");
      return text;
    } catch (CharacterCodingException ex) {
      throw new BusinessException(HttpStatus.BAD_REQUEST, "请上传 UTF-8 编码的 Markdown 文件");
    } catch (IOException ex) {
      log.error("Markdown 文件读取失败", ex);
      throw new BusinessException(HttpStatus.INTERNAL_SERVER_ERROR, "Markdown 文件读取失败");
    }
  }

  /** 粘贴与上传使用相同校验规则；空字符串表示主动清除正文。 */
  public String normalize(String text) {
    if (text == null) return "";
    if (text.startsWith("\uFEFF")) text = text.substring(1);
    if (text.length() > MAX_CHARACTERS || text.indexOf('\0') >= 0)
      throw new BusinessException(HttpStatus.BAD_REQUEST, "Markdown 正文超长或包含非法字符");
    return text;
  }
}
