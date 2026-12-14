# 产品 Markdown 详情接口

## A步：使用方式

后台「产品管理 → 编辑产品」增加「详情 Markdown（所有语言共用）」：

- 直接粘贴 AI 生成的 Markdown，或上传 UTF-8 编码的 `.md` 文件。
- 文件读取后填入编辑框，不保留上传文件；点击「保存到数据库」才与产品一起保存。
- 数据库存储为 `content_record.detail_markdown`，类型 `MEDIUMTEXT`。
- 仅一份正文，中英文页面共用，不自动翻译；名称、简介和旧段落的原有语言逻辑不变。
- 正文非空时优先显示；清空并保存后回退旧 `sections`，不会删除旧段落。
- 支持表格、标题、段落、列表、引用、代码和安全链接。表格支持横向滚动。
- 相邻表格的列数及除首列之外的表头文字一致时，自动连成一张表；首列可分别为“物理性能”“机械性能”等分类名称，各组表头保留底纹。
- 各组仍按标准 Markdown 表格书写，组间只留空行即可；插入标题、段落或分隔线会阻止合并。单表内重复同列结构的分类表头也支持底纹，无需内嵌 HTML。
- 内嵌 HTML 不执行，图片不渲染；正文经白名单过滤后在 SSR 和浏览器中一致渲染。
- AI 生成的技术参数必须核实后发布。

## B步：接口

统一响应：`{"code":0,"msg":"成功","data":...}`，提示文字以实际响应为准。

### 读取上传文件

`POST /api/admin/content/markdown/import`

- `Content-Type: multipart/form-data`，必填文件字段 `file`。
- 需要管理员 Session Cookie `GWWSESSION` 和 CSRF 请求头。
- 先通过 `GET /api/auth/csrf` 获取 `headerName/token`，携带同一会话 Cookie；登录后重新获取。
- 扩展名仅 `.md`（大小写不敏感），文件最多 `800000` 字节，正文最多 `200000` 个 UTF-16 字符单位。
- 支持 UTF-8 BOM；拒绝空文件、空白正文、非法 UTF-8 和 NUL 字符。
- 不保存数据库记录，不保存磁盘文件，不返回文件路径。

成功响应：

```json
{
  "code": 0,
  "msg": "成功",
  "data": {
    "detailMarkdown": "## 技术参数\n\n| 项目 | 数值 |\n| --- | --- |\n| 密度 | 待核实 |"
  }
}
```

状态码：`400` 文件格式、编码、字符或缺少文件；`401` 未登录；`403` 权限或 CSRF 错误；
`413` 文件大小超限；`500` 文件读取失败。

### 保存产品

`POST /api/admin/content/products`

`PUT /api/admin/content/products/{id}`

沿用原有保存接口，新增可选 JSON 字段 `detailMarkdown`，最多 `200000` 个 UTF-16 字符单位。
管理接口均需管理员 Session 和 CSRF。

```json
{
  "name": "产品型号",
  "nameEn": "Product model",
  "category": "材料分类",
  "brand": "品牌",
  "status": "PUBLISHED",
  "description": "中文简介",
  "descriptionEn": "English introduction",
  "imageId": null,
  "sections": [],
  "detailMarkdown": "## 技术参数\n\n| 项目 | 数值 |\n| --- | --- |\n| 密度 | 待核实 |"
}
```

新建时未传正文默认为空；更新时省略或传 `null` 保留已有正文，传 `""` 主动清除。
上传和粘贴均移除正文开头的 UTF-8 BOM，拒绝 NUL 字符，不静默截断超长正文。

### 读取产品

- `GET /api/admin/content/products?page=1&size=20`：返回完整正文，供后台编辑。
- `GET /api/public/content/products/{id}`：已发布产品详情返回 `detailMarkdown`。
- `GET /api/public/content/products`：公开列表不返回 Markdown 正文，避免首页、目录下载全部参数表。
- 旧记录正文为 `NULL` 时字段可能省略；前端按空正文处理。
- 草稿、归档内容不能通过公开详情接口读取。

原有字段继续兼容，详细请求与响应结构见同名 OpenAPI JSON。

## C步：部署

- 新迁移文件：`backend/server/src/main/resources/db/migration/V4__content_detail_markdown.sql`。
- 已启用 Flyway 的环境会在后端启动时自动增加字段；不要修改旧迁移或重复执行。
- 若数据库由手工 SQL 维护且未启用 Flyway，先备份数据库，确认字段不存在后执行该迁移。
- 更新后端与前端依赖并重新构建部署，不能只更新前端。
- 不需要 OSS、新媒体目录或 Markdown 文件服务；正文随数据库一起备份。

验证：后端 13 项相关测试、前端 9 项相关测试和 TypeScript 类型检查通过。
连续分组表格增强：7 项 Markdown 专项测试、TypeScript 检查和浏览器模块打包检查通过；测试样本输出为1张表，保留5组表头和19条参数。
未执行全量构建、真实 MySQL/Flyway 迁移或浏览器交互验收；测试使用 JDK 21 的 `release 17` 编译。
