import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import * as Vue from "vue";
import { renderToString } from "@vue/server-renderer";
import { parse, compileScript, compileTemplate } from "@vue/compiler-sfc";
import { renderDetailMarkdown } from "../app/utils/detailMarkdown.ts";

const markdown = `## 技术参数

| 项目 | 数值 | 单位 |
| --- | ---: | --- |
| 密度 | 1.05 | g/cm³ |

### 应用说明

- 汽车部件
- 家电外壳

**参数请核实**
`;

const groupedTable = (name: string, lastColumn = "单位") => `
| ${name} | 测试条件 | 测试方法 | 测试结果 | ${lastColumn} |
| --- | --- | --- | ---: | --- |
| 测试项目 | | ASTM D792 | 1.05 | g/cm³ |
`;

test("adjacent parameter tables share one table and retain shaded semantic headers", () => {
  const source = readFileSync(new URL("../../产品物性表_上传测试.md", import.meta.url), "utf8");
  const html = renderDetailMarkdown(source);
  assert.equal((html.match(/<table>/g) || []).length, 1);
  assert.equal((html.match(/markdown-table-scroll/g) || []).length, 1);
  assert.equal((html.match(/<thead>/g) || []).length, 1);
  assert.equal((html.match(/<tr>/g) || []).length, 24);
  assert.equal((html.match(/<th(?:\s|>)/g) || []).length, 25);
  assert.equal((html.match(/<td(?:\s|>)/g) || []).length, 95);
  for (const name of ["机械性能", "热性能", "可燃性", "加工条件"])
    assert.match(html, new RegExp(`<th scope="col">${name}</th>`));
  assert.match(html, /text-align:right/);
  assert.match(html, /<h2>数据说明<\/h2>/);
  const component = readFileSync(new URL("../app/components/DetailMarkdown.vue", import.meta.url), "utf8");
  assert.match(component, /:deep\(th\)\s*\{\s*background: #f5f7fa;/);
});

test("headers, descriptions and different columns prevent accidental table merging", () => {
  for (const separator of ["\n## 应用说明\n", "\n说明文字\n", "\n---\n"]) {
    const html = renderDetailMarkdown(groupedTable("物理性能") + separator + groupedTable("机械性能"));
    assert.equal((html.match(/<table>/g) || []).length, 2);
  }
  const html = renderDetailMarkdown(groupedTable("物理性能") + groupedTable("机械性能", "备注"));
  assert.equal((html.match(/<table>/g) || []).length, 2);
  const narrow = "| 项目 | 数值 |\n| --- | --- |\n| 密度 | 1.05 |\n";
  assert.equal((renderDetailMarkdown(groupedTable("物理性能") + "\n" + narrow)
    .match(/<table>/g) || []).length, 2);
});

test("matching category rows inside one Markdown table are promoted to real headers", () => {
  const source = groupedTable("物理性能").trimEnd() + `
| **机械性能** | **测试条件** | **测试方法** | **测试结果** | **单位** |
| 拉伸强度 | | ASTM D638 | 490 | MPa |
| 备注 | | | 普通正文 | |
`;
  const html = renderDetailMarkdown(source);
  assert.equal((html.match(/<table>/g) || []).length, 1);
  assert.match(html, /<th scope="col"><strong>机械性能<\/strong><\/th>/);
  assert.match(html, /<td>拉伸强度<\/td>/);
  assert.match(html, /<td>备注<\/td>/);
  assert.equal((html.match(/<th(?:\s|>)/g) || []).length, 10);
});

test("Markdown renders headings, tables and lists with a scrolling table wrapper", () => {
  const html = renderDetailMarkdown(markdown);
  assert.match(html, /<h2>技术参数<\/h2>/);
  assert.match(html, /<div class="markdown-table-scroll"><table>/);
  assert.match(html, /<th>项目<\/th>/);
  assert.match(html, /text-align:right/);
  assert.match(html, /<td>g\/cm³<\/td>/);
  assert.match(html, /<\/table><\/div>/);
  assert.match(html, /<li>汽车部件<\/li>/);
  assert.match(html, /<strong>参数请核实<\/strong>/);
  assert.equal(renderDetailMarkdown(" \n"), "");
});

test("raw HTML, images, scripts and dangerous URLs cannot execute", () => {
  const html = renderDetailMarkdown(`
<script>alert(1)</script>
<img src=x onerror=alert(1)>
<iframe src="https://example.com"></iframe>
[bad](javascript:alert(1))
[data](data:text/html;base64,PHNjcmlwdD4=)
[relative](//evil.example.com)
![image](https://example.com/image.jpg)
[safe](https://example.com/spec)
[quote](https://example.com/"onmouseover="alert)
`);
  assert.doesNotMatch(html, /<(script|img|iframe)\b/i);
  assert.doesNotMatch(html, /\shref="(?:javascript:|data:|\/\/)/i);
  assert.doesNotMatch(html, /<[^>]*\son(?:error|mouseover)=/i);
  assert.match(html, /href="https:\/\/example.com\/spec"/);
  assert.match(html, /&lt;script&gt;/);
});

test("Markdown component outputs the sanitized table in SSR without window or DOM", async () => {
  const filename = "../app/components/DetailMarkdown.vue";
  const source = readFileSync(new URL(filename, import.meta.url), "utf8");
  const { descriptor } = parse(source);
  const template = compileTemplate({
    source: descriptor.template!.content,
    filename,
    id: "markdown-ssr",
    compilerOptions: { mode: "function" },
  });
  assert.deepEqual(template.errors, []);
  const render = new Function("Vue", template.code)(Vue);
  const html = await renderToString(Vue.createSSRApp({
    render,
    setup: () => ({ html: renderDetailMarkdown(markdown) }),
  }));
  assert.match(html, /class="detail-markdown"/);
  assert.match(html, /<table>/);
  assert.match(html, /技术参数/);

  const groupedHtml = await renderToString(Vue.createSSRApp({
    render,
    setup: () => ({ html: renderDetailMarkdown(groupedTable("物理性能") + groupedTable("机械性能")) }),
  }));
  assert.equal((groupedHtml.match(/<table>/g) || []).length, 1);
  assert.equal((groupedHtml.match(/<thead>/g) || []).length, 1);
  assert.match(groupedHtml, /<th scope="col">机械性能<\/th>/);
});

test("edited Vue components compile and product Markdown is shared across locales", () => {
  for (const filename of [
    "../app/components/AdminDashboard.vue",
    "../app/components/DetailMarkdown.vue",
    "../app/pages/[locale]/[[...slug]].vue",
  ]) {
    const source = readFileSync(new URL(filename, import.meta.url), "utf8");
    const { descriptor, errors } = parse(source);
    assert.deepEqual(errors, []);
    const script = compileScript(descriptor, { id: "markdown-compile" });
    const template = compileTemplate({
      source: descriptor.template!.content,
      filename,
      id: "markdown-compile",
      compilerOptions: { bindingMetadata: script.bindings },
    });
    assert.deepEqual(template.errors, []);
    assert.doesNotMatch(source, /detailMarkdownEn/);
  }
  const admin = readFileSync(new URL("../app/components/AdminDashboard.vue", import.meta.url), "utf8");
  assert.match(admin, /所有语言共用/);
  assert.match(admin, /detailMarkdown: form\.detailMarkdown \|\| ""/);
  const page = readFileSync(new URL("../app/pages/[locale]/[[...slug]].vue", import.meta.url), "utf8");
  assert.match(page, /<DetailMarkdown v-if="product\.detailMarkdown\.trim\(\)"/);
  assert.match(page, /v-else-if="product\.sections/);
});
