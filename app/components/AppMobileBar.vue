<script setup lang="ts">
import { site } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const { open, toggle } = useNav()
</script>

<template>
  <header class="mobile-bar">
    <NuxtLink :to="localePath('/')" class="d-flex align-items-center gap-2">
      <span class="brand-mark">{{ site.brandMark }}</span>
      <span class="brand-name">{{ site.brand }}</span>
    </NuxtLink>
    <LangSwitch variant="bar" class="bar-lang" />
    <button
      class="nav-toggle"
      type="button"
      :aria-label="open ? t('a11y.closeMenu') : t('a11y.openMenu')"
      aria-controls="sidebar"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <i class="bi" :class="open ? 'bi-x-lg' : 'bi-list'" />
    </button>
  </header>
</template>
