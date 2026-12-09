<script setup lang="ts">
const { t } = useI18n()
const { state, close } = useLightbox()

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') close()
}

watch(
  () => state.value.open,
  (isOpen) => document.body.classList.toggle('lightbox-open', isOpen)
)

onMounted(() => document.addEventListener('keydown', onKeydown))

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('lightbox-open')
})
</script>

<template>
  <Teleport to="body">
    <template v-if="state.open">
      <div class="lightbox-backdrop" @click="close" />
      <div class="lightbox modal d-block" role="dialog" aria-modal="true" :aria-label="t('a11y.shotPreview')">
        <div class="modal-dialog modal-dialog-centered modal-xl">
          <div class="modal-content">
            <div class="modal-body p-2">
              <img :src="state.src" :alt="state.alt" class="w-100 rounded">
              <p class="lightbox-caption small mt-2 mb-1 px-2">{{ state.caption }}</p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </Teleport>
</template>
