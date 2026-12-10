// One lightbox for the whole app: a gallery calls `open` with all of its shots
// and the one to show first, then steps through them without closing.
export interface LightboxShot {
  src: string
  alt: string
  caption: string
}

interface LightboxState {
  open: boolean
  shots: LightboxShot[]
  index: number
}

export function useLightbox() {
  const state = useState<LightboxState>('lightbox', () => ({
    open: false,
    shots: [],
    index: 0
  }))

  const current = computed<LightboxShot | null>(() => state.value.shots[state.value.index] ?? null)
  const count = computed(() => state.value.shots.length)
  // A single shot has nothing to step to, so the arrows stay out of the way.
  const canStep = computed(() => state.value.shots.length > 1)

  const open = (shots: LightboxShot[], index = 0) => {
    if (!shots.length) return
    const start = Math.min(Math.max(index, 0), shots.length - 1)
    state.value = { open: true, shots: [...shots], index: start }
  }

  const close = () => {
    state.value = { ...state.value, open: false }
  }

  const step = (delta: number) => {
    const total = state.value.shots.length
    if (total < 2) return
    state.value = { ...state.value, index: (state.value.index + delta + total) % total }
  }

  const next = () => step(1)
  const prev = () => step(-1)

  return { state, current, count, canStep, open, close, next, prev }
}
