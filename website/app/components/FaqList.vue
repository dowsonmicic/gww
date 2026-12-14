<script setup lang="ts">
import { text, type Locale } from "~/data/catalog";
import type { ContentRow } from "~/composables/useJavaApi";

const props = defineProps<{ locale: Locale; rows: ContentRow[] }>();
const t = computed(() => text[props.locale]);
// 英文问题和回答分别回退中文，不因未翻译而丢失已发布内容。
const items = computed(() => props.rows.map((row) => ({
  id: row.id,
  question: (props.locale === "en" ? row.nameEn?.trim() : "") || row.name || "",
  answer: (props.locale === "en" ? row.descriptionEn?.trim() : "") || row.description || "",
})));
</script>

<template>
  <div class="faq-list">
    <details v-for="item in items" :key="item.id" class="faq-item">
      <summary>{{ item.question }}</summary>
      <!-- Vue 文本插值转义用户内容，禁止将回答直接作为 HTML 注入。 -->
      <p>{{ item.answer }}</p>
    </details>
    <p v-if="!items.length" class="muted">{{ t.faqEmpty }}</p>
  </div>
</template>

<style scoped>
.faq-list { max-width: 900px; margin-inline: auto; }
.faq-item { border-bottom: 1px solid var(--line); padding: 24px 0; }
.faq-item:first-child { padding-top: 0; }
.faq-item summary { cursor: pointer; font-size: 18px; line-height: 1.6; font-weight: 600; }
.faq-item summary:focus-visible { outline: 2px solid var(--green); outline-offset: 6px; }
.faq-item p { margin: 16px 0 0; line-height: 1.9; white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
