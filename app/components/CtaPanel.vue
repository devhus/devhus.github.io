<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="section">
    <div class="shell">
      <div class="panel cta-panel reveal">
        <div class="row align-items-center g-4">
          <div class="col-lg-8">
            <p class="eyebrow">{{ t('cta.eyebrow') }}</p>
            <h2 class="section-title mb-2">
              {{ t('cta.titleLead') }} <span class="script">{{ t('cta.titleScript') }}</span>{{ t('cta.titleTail') }}
            </h2>
            <p class="mb-0">{{ t('cta.copy') }}</p>
          </div>
          <div class="col-lg-4 text-lg-end">
            <NuxtLink class="btn-glow" :to="localePath('/contact')">
              <i class="bi bi-send" /> {{ t('cta.button') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
