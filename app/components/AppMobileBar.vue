<script setup lang="ts">
import { site } from '~/data/site'

const { open, toggle } = useNav()
</script>

<template>
  <header class="mobile-bar">
    <NuxtLink to="/" class="d-flex align-items-center gap-2">
      <span class="brand-mark">{{ site.brandMark }}</span>
      <span class="brand-name">{{ site.brand }}</span>
    </NuxtLink>
    <button
      class="nav-toggle"
      type="button"
      :aria-label="open ? 'Close menu' : 'Open menu'"
      aria-controls="sidebar"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <i class="bi" :class="open ? 'bi-x-lg' : 'bi-list'" />
    </button>
  </header>
</template>
