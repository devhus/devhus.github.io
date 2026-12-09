<script setup lang="ts">
import { navigation, site } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()

const year = new Date().getFullYear()
const motto = ['code', 'create', 'grow']
</script>

<template>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <div class="footer-brand">
        <span class="brand-mark">{{ site.brandMark }}</span>
        <span>&copy; {{ year }} {{ t('site.name') }}. {{ t('footer.rights') }}</span>
      </div>
      <nav class="footer-links" :aria-label="t('a11y.footerNav')">
        <NuxtLink v-for="item in navigation" :key="item.key" :to="localePath(item.to)">
          {{ t(`nav.${item.key}`) }}
        </NuxtLink>
      </nav>
      <div class="footer-motto">
        <template v-for="(word, index) in motto" :key="word">
          <i v-if="index > 0">/</i>{{ t(`site.motto.${word}`) }}
        </template>
      </div>
    </div>
  </footer>
</template>
