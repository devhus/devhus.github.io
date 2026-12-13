<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

const { t, locale, locales } = useI18n()
const localePath = useLocalePath()

// An error page replaces the app root, so app.vue never runs and the document
// would keep no lang or dir at all: the Arabic 404 then renders left to right
// with its sidebar flipped. Set the same attributes here from the active
// locale.
const current = computed(() =>
  (locales.value as Array<{ code: string; dir?: string }>).find((item) => item.code === locale.value)
)

const dir = computed(() => current.value?.dir ?? 'ltr')

useHead({
  // Error pages are never worth indexing.
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
  htmlAttrs: { lang: locale.value, dir: dir.value }
})

const goHome = () => clearError({ redirect: localePath('/') })
</script>

<template>
  <NuxtLayout>
    <section class="page-head">
      <div class="art" aria-hidden="true" />
      <div class="shell">
        <p class="eyebrow">{{ error.statusCode }}</p>
        <h1 class="section-title">{{ t('error.titleLead') }} <span class="script">{{ t('error.titleScript') }}</span></h1>
        <p class="lead-copy">{{ error.statusMessage || t('error.default') }}</p>
        <div class="hero-actions">
          <button class="btn-glow" type="button" @click="goHome"><i class="bi bi-house" /> {{ t('error.home') }}</button>
          <NuxtLink class="btn-ghost" :to="localePath('/projects')">
            <i class="bi bi-grid" /> {{ t('error.projects') }}
          </NuxtLink>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
