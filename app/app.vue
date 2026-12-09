<script setup lang="ts">
// The document language and writing direction follow the active locale, so
// Arabic renders right to left from the first paint of the prerendered page.
const { locale, locales } = useI18n()

const current = computed(() =>
  (locales.value as Array<{ code: string; dir?: string }>).find((item) => item.code === locale.value)
)

const dir = computed(() => current.value?.dir ?? 'ltr')

useHead(() => ({
  htmlAttrs: { lang: locale.value, dir: dir.value }
}))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
