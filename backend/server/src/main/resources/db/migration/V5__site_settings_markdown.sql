-- 企业介绍支持 Markdown，中英文各可至 20 万字符，
-- site-basic 记录的 description(JSON) 可能超过 TEXT(64KB)，统一扩为 MEDIUMTEXT。
ALTER TABLE content_record MODIFY COLUMN description MEDIUMTEXT NOT NULL COMMENT '中文说明';
ALTER TABLE content_record MODIFY COLUMN description_en MEDIUMTEXT NOT NULL COMMENT '英文说明';
