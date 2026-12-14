<script setup lang="ts">
import { text, type Locale } from "~/data/catalog";
const config = useRuntimeConfig();
const site = await useSiteSettings();
const route = useRoute();
// 后台使用独立界面，不显示官网导航、页脚和浮动客服。
const isAdmin = computed(
  () => route.path === "/admin" || route.path.startsWith("/admin/"),
);
// URL决定当前显示语言；中英文页面共享导航和页脚组件。
const locale = computed<Locale>(() =>
  route.params.locale === "en" ? "en" : "zh",
);
const t = computed(() => text[locale.value]);
const menuOpen = ref(false);
const aboutOpen = ref(false);
const aboutActive = computed(() => /^\/(?:zh|en)\/(?:about|faq)\/?$/.test(route.path));
function closeAbout(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null))
    aboutOpen.value = false;
}
function hoverAbout(event: PointerEvent, open: boolean) {
  // 触屏只通过点击切换，避免模拟 hover 导致第一次点击立即收起。
  if (event.pointerType === "mouse") aboutOpen.value = open;
}
// 记住手动选择的语言一年，供根路径跳转使用；此Cookie不是登录凭证。
const preferred = useCookie<string>("site-locale", {
  sameSite: "lax",
  maxAge: 31536000,
});
const links = ["", "about", "products", "articles", "brands", "contact"];
const company = computed(
  () =>
    (locale.value === "en"
      ? site.value.companyNameEn
      : site.value.companyName) || t.value.name,
);
// 只替换语言前缀，保留当前产品/文章路径。
const switchLink = computed(() =>
  route.path.replace(
    /^\/(zh|en)(?=\/|$)/,
    locale.value === "zh" ? "/en" : "/zh",
  ),
);
// 点击导航后收起手机菜单。
watch(
  () => route.path,
  () => {
    menuOpen.value = false;
    aboutOpen.value = false;
  },
);
useHead(() => ({
  htmlAttrs: { lang: locale.value },
  // 全局 Organization schema — 告诉 Google "这个站属于 GWW 公司"
  // 每页都注入一次，和页面级 BreadcrumbList/Product schema 并存
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: company.value,
        url: config.public.siteUrl,
        logo: `${config.public.siteUrl}/images/brands/brand_j.png`,
        contactPoint: config.public.contactEmail || config.public.contactPhone ? {
          "@type": "ContactPoint",
          email: config.public.contactEmail || undefined,
          telephone: config.public.contactPhone || undefined,
          contactType: "sales",
        } : undefined,
      }),
    },
  ],
}));
</script>

<template>
  <div v-if="isAdmin">
    <NuxtPage />
  </div>
  <div v-else>
    <div class="top-strip">
      <div class="container">
        <span class="top-strip-tagline">
          <span aria-hidden="true" class="top-strip-icon">◉</span>
          {{ locale === "en" ? "High-end engineering plastics and resin supplier" : "高端工程塑料与树脂供应商" }}
        </span>
        <span class="top-strip-contact">
          <a v-if="site.contactEmail" :href="`mailto:${site.contactEmail}`" class="top-strip-link">
            <span aria-hidden="true" class="top-strip-icon">✉</span>
            {{ site.contactEmail }}
          </a>
          <a v-if="site.contactPhone" :href="`tel:${site.contactPhone}`" class="top-strip-link">
            <span aria-hidden="true" class="top-strip-icon">☏</span>
            {{ site.contactPhone }}
          </a>
        </span>
      </div>
    </div>
    <header class="site-header">
      <div class="container header-inner">
        <NuxtLink :to="`/${locale}`" class="identity" :aria-label="t.nav[0]">
          <img class="brand-mark" src="/images/brands/brand_j.png" alt="logo" />
          <span><strong>{{ company }}</strong><small>{{ t.tagline }}</small></span>
        </NuxtLink>
        <button class="menu-toggle" :aria-label="t.menu" :aria-expanded="menuOpen" aria-controls="main-nav"
          @click="menuOpen = !menuOpen">
          ☰
        </button>
        <nav id="main-nav" :class="{ open: menuOpen }" :aria-label="locale === 'zh' ? '主导航' : 'Main navigation'">
          <template v-for="(path, i) in links" :key="path">
            <div v-if="path === 'about'" class="about-navigation" :class="{ open: aboutOpen }"
              @pointerenter="hoverAbout($event, true)" @pointerleave="hoverAbout($event, false)"
              @focusout="closeAbout" @keydown.esc="aboutOpen = false">
              <button type="button" class="about-navigation-toggle" :class="{ active: aboutActive }"
                aria-controls="about-submenu" :aria-expanded="aboutOpen" @click="aboutOpen = !aboutOpen">
                {{ t.nav[i] }} <span aria-hidden="true" class="about-arrow"></span>
              </button>
              <div v-show="aboutOpen" id="about-submenu" class="about-submenu">
                <NuxtLink :to="`/${locale}/about`">{{ t.aboutUs }}</NuxtLink>
                <NuxtLink :to="`/${locale}/faq`">{{ t.faq }}</NuxtLink>
              </div>
            </div>
            <NuxtLink v-else :to="`/${locale}${path ? '/' + path : ''}`">{{ t.nav[i] }}</NuxtLink>
          </template>
        </nav>
        <NuxtLink class="language" :to="switchLink" @click="preferred = locale === 'zh' ? 'en' : 'zh'">{{ locale ===
          "zh" ? "English" : "中文" }}
          <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
    </header>
    <main id="main-content">
      <NuxtPage />
    </main>
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <h2>{{ company }}</h2>
          <p>{{ t.tagline }}</p>
          <p class="footer-note">{{ t.note }}</p>
        </div>
        <div>
          <h3>{{ t.nav[1] }}</h3>
          <NuxtLink :to="`/${locale}/about`">{{ t.aboutUs }}</NuxtLink>
          <NuxtLink :to="`/${locale}/faq`">{{ t.faq }}</NuxtLink>
          <!-- <NuxtLink :to="`/${locale}/brands`">{{ t.nav[3] }}</NuxtLink> -->
        </div>
        <div>
          <h3>{{ t.nav[2] }}</h3>
          <NuxtLink :to="`/${locale}/products`">{{ t.nav[2] }}</NuxtLink>
          <NuxtLink :to="`/${locale}/brands`">{{ t.nav[3] }}</NuxtLink>
        </div>
        <div>
          <h3>{{ t.contact }}</h3>
          <p>{{ t.email }}: {{ site.contactEmail || t.unconfigured }}</p>
          <p>{{ t.phone }}: {{ site.contactPhone || t.unconfigured }}</p>
          <NuxtLink :to="`/${locale}/contact`">{{ t.contact }} ↗</NuxtLink>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>{{ t.copyright.replace("{year}", String(new Date().getFullYear())) }}</span>
        <span class="footer-legal">
          <NuxtLink :to="`/${locale}/privacy`">{{ t.privacy }}</NuxtLink>
          <span class="footer-divider">|</span>
          <NuxtLink :to="`/${locale}/terms`">{{ t.terms }}</NuxtLink>
        </span>
      </div>
    </footer>
    <a v-if="site.supportUrl" class="floating-contact" :href="site.supportUrl" target="_blank"
      rel="noopener noreferrer">{{ t.support }} ↗</a>
    <NuxtLink v-else class="floating-contact" :to="`/${locale}/contact`">{{ t.contact }} ↗</NuxtLink>
  </div>
</template>
