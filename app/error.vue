<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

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

// The server's status line is English ("Page not found: /ar/..."). On the
// Arabic page the sentence above it is ours, and the raw line is kept under it
// in Latin reading order as a technical detail.
const isArabic = computed(() => locale.value === 'ar')
const statusLine = computed(() => props.error.statusMessage || '')
</script>

<template>
  <NuxtLayout>
    <section class="page-head">
      <div class="art" aria-hidden="true" />
      <div class="shell">
        <p class="eyebrow">{{ error.statusCode }}</p>
        <h1 class="section-title">{{ t('error.titleLead') }} <span class="script">{{ t('error.titleScript') }}</span></h1>
        <p class="lead-copy">{{ isArabic ? t('error.default') : (statusLine || t('error.default')) }}</p>
        <p v-if="isArabic && statusLine" class="error-status"><bdi dir="ltr">{{ statusLine }}</bdi></p>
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

<style scoped lang="scss">
// The raw status line under our own sentence: small, muted, and read left to
// right whatever the page direction is.
.error-status {
  margin-top: -0.5rem;
  font-size: 12.5px;
  letter-spacing: 0.01em;
}
</style>
