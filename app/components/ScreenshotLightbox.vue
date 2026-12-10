<script setup lang="ts">
const { t } = useI18n()
const { state, current, count, canStep, close, next, prev } = useLightbox()

// Direction comes from the document, so the arrows mean the same thing the
// reader sees in either language.
const isRtl = () => document.documentElement.getAttribute('dir') === 'rtl'

const onKeydown = (event: KeyboardEvent) => {
  if (!state.value.open) return
  if (event.key === 'Escape') {
    close()
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    isRtl() ? next() : prev()
    return
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    isRtl() ? prev() : next()
  }
}

// Touch: a horizontal drag across the shot moves to the neighbour.
let touchStartX = 0
let touchStartY = 0

const onTouchStart = (event: TouchEvent) => {
  const touch = event.changedTouches[0]
  if (!touch) return
  touchStartX = touch.clientX
  touchStartY = touch.clientY
}

const onTouchEnd = (event: TouchEvent) => {
  const touch = event.changedTouches[0]
  if (!touch) return
  const dx = touch.clientX - touchStartX
  const dy = touch.clientY - touchStartY
  if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return
  const towardsNext = isRtl() ? dx > 0 : dx < 0
  towardsNext ? next() : prev()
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
    <template v-if="state.open && current">
      <div class="lightbox-backdrop" @click="close" />
      <div class="lightbox modal d-block" role="dialog" aria-modal="true" :aria-label="t('a11y.shotPreview')">
        <div class="modal-dialog modal-dialog-centered modal-xl">
          <div class="modal-content">
            <div class="lightbox-bar">
              <span class="lightbox-count">{{ state.index + 1 }} / {{ count }}</span>
              <button type="button" class="lightbox-btn lightbox-close" :aria-label="t('a11y.closeShot')" @click="close">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div class="modal-body p-2">
              <div class="lightbox-stage" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
                <img :src="current.src" :alt="current.alt" class="w-100 rounded" draggable="false">
                <button
                  v-if="canStep"
                  type="button"
                  class="lightbox-btn lightbox-prev"
                  :aria-label="t('a11y.prevShot')"
                  @click.stop="prev"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                </button>
                <button
                  v-if="canStep"
                  type="button"
                  class="lightbox-btn lightbox-next"
                  :aria-label="t('a11y.nextShot')"
                  @click.stop="next"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
              <p class="lightbox-caption small mt-2 mb-1 px-2">{{ current.caption }}</p>
            </div>
          </div>
        </div>
      </div>
    </template>
  </Teleport>
</template>
