<script setup lang="ts">
import { renderDetailMarkdown } from "~/utils/detailMarkdown";

const props = defineProps<{ source: string }>();
const html = computed(() => renderDetailMarkdown(props.source));
</script>

<template>
  <!-- 只渲染统一过滤后的 HTML，服务端直接输出正文供搜索引擎读取。 -->
  <div class="detail-markdown" v-html="html" />
</template>

<style scoped>
.detail-markdown {
  min-width: 0;
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.detail-markdown :deep(h1),
.detail-markdown :deep(h2),
.detail-markdown :deep(h3),
.detail-markdown :deep(h4) {
  margin: 1.8em 0 0.7em;
  line-height: 1.4;
}
.detail-markdown :deep(> :first-child) {
  margin-top: 0;
}
.detail-markdown :deep(p),
.detail-markdown :deep(ul),
.detail-markdown :deep(ol) {
  margin: 0.8em 0;
}
.detail-markdown :deep(ul),
.detail-markdown :deep(ol) {
  padding-left: 1.5em;
}
.detail-markdown :deep(ul) {
  list-style: disc;
}
.detail-markdown :deep(ol) {
  list-style: decimal;
}
.detail-markdown :deep(.markdown-table-scroll) {
  max-width: 100%;
  overflow-x: auto;
  margin: 1.2em 0;
}
.detail-markdown :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95em;
}
.detail-markdown :deep(th),
.detail-markdown :deep(td) {
  border: 1px solid #dfe4ea;
  padding: 12px 18px;
  min-width: 110px;
  text-align: left;
  overflow-wrap: normal;
}
/* 首组表头和表内后续分类表头共用底纹。 */
.detail-markdown :deep(th) {
  background: #f5f7fa;
  font-weight: 600;
}
.detail-markdown :deep(blockquote) {
  margin: 1em 0;
  padding: 0.5em 1em;
  border-left: 3px solid #dfe4ea;
}
.detail-markdown :deep(pre) {
  max-width: 100%;
  overflow-x: auto;
  padding: 16px;
  background: #f5f7fa;
}
.detail-markdown :deep(a) {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
