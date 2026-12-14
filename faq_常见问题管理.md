# 常见问题管理

## A步：页面使用

- 官网导航“关于”下拉包含“关于我们”和“常见问题”；关于我们原地址不变。
- 常见问题地址为 `/zh/faq`、`/en/faq`，页脚同样提供入口。
- 后台侧栏新增“常见问题”，支持列表查询、问题/回答搜索、状态筛选、新增、编辑、删除和分页。
- 中文问题和回答必填，英文问题和英文回答选填；英文页分别回退中文。
- 保存为 `content_record` 中 `kind=faq` 的记录，复用现有 MySQL 表，无需新增迁移。
- 官网只显示已发布的问题，按更新时间倒序；草稿与归档仅在后台可见。
- 回答按纯文本安全显示并保留换行，不支持内嵌 HTML；列表采用点击展开方式。
- 保存、归档和删除后清理公开内容缓存，刷新官网即可读取最新数据。

## B步：接口

统一响应：`{"code":0,"msg":"成功","data":...}`。提示文字以实际接口响应为准。

管理接口需要管理员登录 Session Cookie `GWWSESSION`。修改操作还需 CSRF：
通过 `GET /api/auth/csrf` 获取 `headerName/token`，携带同一会话；登录后重新获取。

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/admin/content/faq?page=1&size=20` | 管理列表，包含全部状态 |
| POST | `/api/admin/content/faq` | 新增问题 |
| PUT | `/api/admin/content/faq/{id}` | 完整更新问题 |
| DELETE | `/api/admin/content/faq/{id}` | 删除问题 |
| GET | `/api/public/content/faq` | 全部已发布问题，无需登录 |
| GET | `/api/public/content/faq/{id}` | 已发布问题详情，无需登录 |

管理列表分页参数：`page` 为 1～10000，`size` 为 1～100；返回数组，不包含总条数。
后台逐页读取后执行搜索、筛选与分页；搜索不会改变数据库内容。

新增/修改请求：

```json
{
  "name": "可以申请样品吗？",
  "nameEn": "Can I request samples?",
  "description": "请联系我们说明材料型号和用途。",
  "descriptionEn": "Please contact us with the material grade and application.",
  "status": "PUBLISHED"
}
```

- `name`：中文问题，必填，去除首尾空白后最多 120 个字符。
- `nameEn`：英文问题，选填，最多 180 个字符。
- `description`：中文回答，必填，最多 20000 个字符，不接受纯空白。
- `descriptionEn`：英文回答，选填，最多 20000 个字符。
- `status`：必填，仅允许 `DRAFT`、`PUBLISHED`、`ARCHIVED`。
- 更新为完整更新，请携带上述字段；省略英文字段会清空原英文内容。
- 复用内容 DTO 的其他字段不用于常见问题，无需提供。

返回的 `data` 为内容对象（列表为对象数组），问题位于 `name/nameEn`，
回答位于 `description/descriptionEn`。删除成功的 `data` 为 `null`。

常见错误：`400` 参数校验失败；`401` 未登录；`403` 非管理员或缺少 CSRF；
`404` 更新/删除记录不存在，或请求未发布的公开详情。

## C步：部署与验证

重新构建并部署前端与后端；本功能无需数据库结构变更。不要只更新前端。
后台新增问题默认草稿，完成编辑后选择“已发布”保存，官网才显示。

测试使用隔离 H2 数据库，不操作本地或生产 MySQL；前端包含 SSR、英文回退、
转义、空列表、组件编译和菜单路由回归验证。未自动打开预览。

验证结果：19 项前端相关测试、9 项后端相关测试（其中 FAQ 4 项）及 TypeScript
检查通过。未执行全量构建、浏览器交互验收或生产部署。
