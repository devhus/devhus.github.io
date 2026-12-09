// Fades `.reveal` elements in as they scroll into view, the same behaviour the
// original site got from its script. Runs again after every route change.
export function useScrollReveal() {
  if (import.meta.server) return

  const route = useRoute()
  let observer: IntersectionObserver | null = null

  const getObserver = () => {
    observer ??= new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in')
          observer?.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    )
    return observer
  }

  const observe = () => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.in)'))
    if (!elements.length) return

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in'))
      return
    }

    const intersectionObserver = getObserver()

    elements.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index % 6, 5) * 60}ms`

      // Whatever is already on screen appears straight away; the observer only
      // handles what is still below the fold.
      const { top, bottom } = element.getBoundingClientRect()
      if (top < window.innerHeight * 0.92 && bottom > 0) {
        element.classList.add('in')
      } else {
        intersectionObserver.observe(element)
      }
    })
  }

  onMounted(async () => {
    await nextTick()
    observe()
  })

  watch(
    () => route.fullPath,
    async () => {
      await nextTick()
      observe()
    }
  )
}
