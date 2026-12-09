<script setup lang="ts">
const { t } = useI18n()

const visible = ref(false)

const onScroll = () => {
  visible.value = window.scrollY > 420
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <button class="to-top" :class="{ show: visible }" type="button" :aria-label="t('a11y.backToTop')" @click="toTop">
    <i class="bi bi-arrow-up" />
  </button>
</template>
