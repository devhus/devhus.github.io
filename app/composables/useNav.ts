// Shared state for the off-canvas sidebar on small screens.
export function useNav() {
  const open = useState('nav-open', () => false)
  const route = useRoute()

  const close = () => {
    open.value = false
  }

  const toggle = () => {
    open.value = !open.value
  }

  if (import.meta.client) {
    watch(open, (isOpen) => document.body.classList.toggle('nav-open', isOpen))

    // A new page always starts with the menu closed.
    watch(() => route.fullPath, close)

    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    onMounted(() => document.addEventListener('keydown', onKeydown))
    onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
  }

  return { open, toggle, close }
}
