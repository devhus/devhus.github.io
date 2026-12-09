<script setup lang="ts">
// The document language and writing direction follow the active locale, so
// Arabic renders right to left from the first paint of the prerendered page.
const { locale, locales } = useI18n()

const current = computed(() =>
  (locales.value as Array<{ code: string; dir?: string }>).find((item) => item.code === locale.value)
)

const dir = computed(() => current.value?.dir ?? 'ltr')

// Preload only the font the page actually renders in: Poppins for English,
// Cairo for Arabic. A wasted preload competes with the first paint.
useHead(() => ({
  htmlAttrs: { lang: locale.value, dir: dir.value },
  link: [
    locale.value === 'ar'
      ? { rel: 'preload', as: 'font', type: 'font/woff2', href: '/assets/fonts/cairo-arabic.woff2', crossorigin: '' }
      : { rel: 'preload', as: 'font', type: 'font/woff2', href: '/assets/fonts/poppins-400.woff2', crossorigin: '' }
  ]
}))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
