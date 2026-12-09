<script setup lang="ts">
import { navigation, site, socials } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path)

const isActive = (to: string) => {
  const target = normalize(localePath(to))
  const current = normalize(route.path)
  if (target === normalize(localePath('/'))) return current === target
  if (target.endsWith('/projects')) return current === target || current.includes('/project')
  return current === target || current.startsWith(`${target}/`)
}
</script>

<template>
  <aside id="sidebar" class="sidebar" :aria-label="t('a11y.mainNav')">
    <NuxtLink class="brand" :to="localePath('/')">
      <span class="brand-mark">{{ site.brandMark }}</span>
      <span class="brand-name">{{ site.brand }}</span>
      <span class="brand-role">{{ t('site.role') }}</span>
    </NuxtLink>

    <nav class="side-nav">
      <NuxtLink
        v-for="item in navigation"
        :key="item.key"
        :to="localePath(item.to)"
        :class="{ active: isActive(item.to) }"
        :aria-current="isActive(item.to) ? 'page' : undefined"
      >
        <i class="bi" :class="item.icon" />
        <span>{{ t(`nav.${item.key}`) }}</span>
      </NuxtLink>
    </nav>

    <div class="side-foot">
      <LangSwitch class="side-lang" />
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
