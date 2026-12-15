-- 英文 Markdown 详情正文，选填；为空时英文页回退使用 detail_markdown。
ALTER TABLE content_record ADD COLUMN detail_markdown_en MEDIUMTEXT NULL;
