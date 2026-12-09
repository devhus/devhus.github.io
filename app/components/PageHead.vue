<script setup lang="ts">
interface Crumb {
  label: string
  to: string
}

defineProps<{
  eyebrow: string
  lead?: string
  crumb?: Crumb
}>()
</script>

<template>
  <section class="page-head">
    <div class="art" aria-hidden="true" />
    <div class="shell">
      <NuxtLink v-if="crumb" class="crumb" :to="crumb.to">
        <i class="bi bi-arrow-left" /> {{ crumb.label }}
      </NuxtLink>
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1 class="section-title"><slot name="title" /></h1>
      <p v-if="lead" class="lead-copy">{{ lead }}</p>
      <slot />
    </div>
  </section>
</template>
