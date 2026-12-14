-- 各语言共用一份 Markdown 正文；旧记录为空时继续使用 sections。
ALTER TABLE content_record ADD COLUMN detail_markdown MEDIUMTEXT NULL;
