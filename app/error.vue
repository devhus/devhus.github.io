<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section class="page-head">
      <div class="art" aria-hidden="true" />
      <div class="shell">
        <p class="eyebrow">{{ error.statusCode }}</p>
        <h1 class="section-title">This page went <span class="script">missing</span></h1>
        <p class="lead-copy">{{ error.statusMessage || 'The page you were looking for is not here.' }}</p>
        <div class="hero-actions">
          <button class="btn-glow" type="button" @click="goHome"><i class="bi bi-house" /> Back home</button>
          <NuxtLink class="btn-ghost" to="/projects"><i class="bi bi-grid" /> See the projects</NuxtLink>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
