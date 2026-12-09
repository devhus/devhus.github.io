<script setup lang="ts">
import { navigation, site } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <div class="footer-brand">
        <span class="brand-mark">{{ site.brandMark }}</span>
        <span>&copy; {{ year }} {{ site.name }}. All rights reserved.</span>
      </div>
      <nav class="footer-links" aria-label="Footer">
        <NuxtLink v-for="item in navigation" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink>
      </nav>
      <div class="footer-motto">
        <template v-for="(word, index) in site.motto" :key="word">
          <i v-if="index > 0">/</i>{{ word }}
        </template>
      </div>
    </div>
  </footer>
</template>
