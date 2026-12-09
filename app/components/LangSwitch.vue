<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'sidebar' | 'bar' }>(), { variant: 'sidebar' })

const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

// "EN / ع" reads the same in both directions and needs no translation.
const shortLabel = (code: string) => (code === 'ar' ? 'ع' : code.toUpperCase())

const items = computed(() =>
  (locales.value as Array<{ code: string }>).map((item) => ({
    code: item.code,
    short: shortLabel(item.code),
    // Named in the language of the page you are on, not the one you switch to.
    name: t(`lang.${item.code}`),
    to: switchLocalePath(item.code as 'en' | 'ar')
  }))
)
</script>

<template>
  <nav class="lang-switch" :class="`lang-switch--${variant}`" :aria-label="t('lang.label')">
    <i class="bi bi-translate lang-switch-icon" aria-hidden="true" />
    <NuxtLink
      v-for="item in items"
      :key="item.code"
      :to="item.to"
      class="lang-opt"
      :class="{ active: locale === item.code }"
      :aria-current="locale === item.code ? 'true' : undefined"
      :aria-label="item.name"
      :title="locale === item.code ? item.name : t('lang.switchTo', { language: item.name })"
      :lang="item.code"
    >
      {{ item.short }}
    </NuxtLink>
  </nav>
</template>
