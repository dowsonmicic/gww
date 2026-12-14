import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import { parse, compileScript, compileTemplate, compileStyle } from "@vue/compiler-sfc";
import { computed, createSSRApp } from "vue";
import { renderToString } from "@vue/server-renderer";
import ts from "typescript";
import { resolvePath, text } from "../app/data/catalog.ts";

const require = createRequire(import.meta.url);
const source = readFileSync(new URL("../app/components/FaqList.vue", import.meta.url), "utf8");
const { descriptor, errors } = parse(source);
assert.deepEqual(errors, []);
const script = compileScript(descriptor, { id: "faq-test", inlineTemplate: true });
const javascript = ts.transpileModule(script.content, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const module = { exports: {} as { default?: object } };
new Function("require", "module", "exports", "computed", javascript)(
  (name: string) => name === "~/data/catalog" ? { text } : require(name),
  module, module.exports, computed,
);

test("About contains two valid routes without allowing nested FAQ detail routes", () => {
  assert.equal(text.zh.nav[1], "关于");
  assert.equal(text.zh.aboutUs, "关于我们");
  assert.equal(resolvePath(["about"])?.type, "about");
  assert.equal(resolvePath(["faq"])?.type, "faq");
  assert.equal(resolvePath(["faq", "unknown"]), null);
  assert.equal(resolvePath(["about", "faq"]), null);
  assert.deepEqual(Object.keys(text.zh).sort(), Object.keys(text.en).sort());
});

test("FAQ SSR renders translated questions and answers, escaping HTML and falling back to Chinese", async () => {
  const rows = [
    { id: "1", name: "问题一", nameEn: "Question one", description: "中文回答", descriptionEn: "English answer" },
    { id: "2", name: "问题二", nameEn: " ", description: "<script>alert(1)</script>\n第二行", descriptionEn: "" },
  ];
  for (const locale of ["zh", "en"]) {
    const html = await renderToString(createSSRApp(module.exports.default!, { locale, rows }));
    assert.equal((html.match(/<details\b/g) || []).length, 2);
    assert.equal((html.match(/<summary\b/g) || []).length, 2);
    assert.match(html, locale === "zh" ? /问题一/ : /Question one/);
    assert.match(html, locale === "zh" ? /中文回答/ : /English answer/);
    assert.match(html, /问题二/);
    assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;\n第二行/);
    assert.doesNotMatch(html, /<script>/);
  }
  assert.match(descriptor.styles[0]!.content, /white-space: pre-wrap/);
});

test("empty FAQ lists show a localized empty state without fake entries", async () => {
  for (const locale of ["zh", "en"]) {
    const html = await renderToString(createSSRApp(module.exports.default!, { locale, rows: [] }));
    assert.match(html, locale === "zh" ? /暂无常见问题/ : /No frequently asked questions yet/);
    assert.doesNotMatch(html, /<details/);
  }
});

test("navigation, admin editor and page compile with FAQ entry and backend-only content", () => {
  for (const filename of ["../app/app.vue", "../app/components/AdminDashboard.vue",
    "../app/pages/[locale]/[[...slug]].vue", "../app/components/FaqList.vue"]) {
    const raw = readFileSync(new URL(filename, import.meta.url), "utf8");
    const { descriptor, errors } = parse(raw);
    assert.deepEqual(errors, []);
    const script = compileScript(descriptor, { id: "faq-compile" });
    const template = compileTemplate({
      source: descriptor.template!.content, filename, id: "faq-compile",
      compilerOptions: { bindingMetadata: script.bindings },
    });
    assert.deepEqual(template.errors, []);
    for (const style of descriptor.styles)
      assert.deepEqual(compileStyle({ source: style.content, filename, id: "faq-compile" }).errors, []);
  }
  const app = readFileSync(new URL("../app/app.vue", import.meta.url), "utf8");
  assert.match(app, /aria-expanded="aboutOpen"/);
  assert.match(app, /keydown\.esc/);
  assert.match(app, /\/faq`/);
  const admin = readFileSync(new URL("../app/components/AdminDashboard.vue", import.meta.url), "utf8");
  assert.match(admin, /id: "faq", name: "常见问题"/);
  assert.match(admin, /\["products", "articles", "faq"\]/);
  assert.match(admin, /请填写问题和回答/);
  assert.match(admin, /搜索问题或回答/);
  assert.match(admin, /api\/admin\/content\/\$\{recordKey\.value\}/);
  const page = readFileSync(new URL("../app/pages/[locale]/[[...slug]].vue", import.meta.url), "utf8");
  assert.match(page, /view\.value\?\.type === "faq"/);
  assert.match(page, /\/api\/public\/content\/faq/);
  assert.match(page, /<FaqList :locale="locale" :rows="faqResult\?\.data \|\| \[\]"/);
});
