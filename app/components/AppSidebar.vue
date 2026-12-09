<script setup lang="ts">
import { navigation, site, socials } from '~/data/site'

const route = useRoute()

const isActive = (to: string) => {
  if (to === '/') return route.path === '/'
  if (to === '/projects') return route.path === to || route.path.startsWith('/project')
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<template>
  <aside id="sidebar" class="sidebar" aria-label="Main navigation">
    <NuxtLink class="brand" to="/">
      <span class="brand-mark">{{ site.brandMark }}</span>
      <span class="brand-name">{{ site.brand }}</span>
      <span class="brand-role">{{ site.role }}</span>
    </NuxtLink>

    <nav class="side-nav">
      <NuxtLink
        v-for="item in navigation"
        :key="item.to"
        :to="item.to"
        :class="{ active: isActive(item.to) }"
        :aria-current="isActive(item.to) ? 'page' : undefined"
      >
        <i class="bi" :class="item.icon" />
        <span>{{ item.label }}</span>
      </NuxtLink>
    </nav>

    <div class="side-foot">
      <div class="social-row">
        <a
          v-for="social in socials"
          :key="social.label"
          :href="social.href"
          :target="social.external ? '_blank' : undefined"
          :rel="social.external ? 'noopener' : undefined"
          :aria-label="social.label"
        >
          <i class="bi" :class="social.icon" />
        </a>
      </div>
    </div>
  </aside>
</template>
