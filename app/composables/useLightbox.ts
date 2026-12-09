// One lightbox for the whole app: galleries call `open` with the shot to show.
export interface LightboxShot {
  src: string
  alt: string
  caption: string
}

interface LightboxState extends LightboxShot {
  open: boolean
}

export function useLightbox() {
  const state = useState<LightboxState>('lightbox', () => ({
    open: false,
    src: '',
    alt: '',
    caption: ''
  }))

  const open = (shot: LightboxShot) => {
    state.value = { ...shot, open: true }
  }

  const close = () => {
    state.value = { ...state.value, open: false }
  }

  return { state, open, close }
}
