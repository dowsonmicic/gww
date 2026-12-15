<script setup lang="ts">
import { ref, computed } from "vue";
import { text, type Locale } from "~/data/catalog";
import type { ContentRow } from "~/composables/useJavaApi";

const props = defineProps<{ locale: Locale; rows: ContentRow[] }>();
const t = computed(() => text[props.locale]);

// 搜索关键词（支持中英文，不区分大小写）
const keyword = ref("");

// 英文问题和回答分别回退中文，不因未翻译而丢失已发布内容。
const items = computed(() => props.rows.map((row) => ({
  id: row.id,
  question: (props.locale === "en" ? row.nameEn?.trim() : "") || row.name || "",
  answer: (props.locale === "en" ? row.descriptionEn?.trim() : "") || row.description || "",
})));

// 按关键词过滤问题或答案
const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  if (!kw) return items.value;
  return items.value.filter((item) =>
    item.question.toLowerCase().includes(kw)
    || item.answer.toLowerCase().includes(kw),
  );
});
</script>

<template>
  <div class="faq-list">
    <!-- 搜索框 -->
    <div class="faq-search">
      <input
        v-model="keyword"
        type="search"
        :placeholder="t.faqSearch"
        class="faq-search-input"
        autocomplete="off"
      />
    </div>

    <details v-for="item in filtered" :key="item.id" class="faq-item">
      <summary>{{ item.question }}</summary>
      <!-- Vue 文本插值转义用户内容，禁止将回答直接作为 HTML 注入。 -->
      <p>{{ item.answer }}</p>
    </details>

    <p v-if="!items.length" class="muted faq-tip">{{ t.faqEmpty }}</p>
    <p v-else-if="!filtered.length" class="muted faq-tip">{{ t.faqNoResult }}</p>
  </div>
</template>

<style scoped>
.faq-list { max-width: 900px; margin-inline: auto; }

/* 搜索框样式 */
.faq-search { margin-bottom: 32px; }
.faq-search-input {
  width: 100%;
  padding: 12px 16px;
  font-size: 15px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  color: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.faq-search-input::placeholder { color: #999; }
.faq-search-input:focus {
  outline: none;
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(77, 102, 72, 0.12);
}

.faq-item { border-bottom: 1px solid var(--line); padding: 24px 0; }
.faq-item:first-child { padding-top: 0; }
.faq-item summary { cursor: pointer; font-size: 18px; line-height: 1.6; font-weight: 600; }
.faq-item summary:focus-visible { outline: 2px solid var(--green); outline-offset: 6px; }
.faq-item p { margin: 16px 0 0; line-height: 1.9; white-space: pre-wrap; overflow-wrap: anywhere; }

.faq-tip { margin-top: 24px; }
</style>
