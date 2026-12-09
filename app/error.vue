<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

const { t } = useI18n()
const localePath = useLocalePath()

// Error pages are never worth indexing.
useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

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
