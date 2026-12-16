<script setup lang="ts">
// The DevHus mark. Decorative: every place it appears already carries the name
// as text, so the image stays out of the accessibility tree.
import { site } from '~/data/site'
</script>

<template>
  <img class="brand-mark" :src="site.logo" alt="" aria-hidden="true" width="48" height="48" decoding="async">
</template>
