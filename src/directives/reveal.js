/**
 * Directive v-reveal
 * Membuat elemen muncul dengan animasi halus saat masuk ke viewport.
 * Pemakaian: v-reveal atau v-reveal="120" (delay dalam ms).
 */
export const reveal = {
  mounted(el, binding) {
    const prefersReduced =
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
    if (prefersReduced || !('IntersectionObserver' in window)) return

    const delay = typeof binding.value === 'number' ? binding.value : (binding.value?.delay ?? 0)

    el.classList.add('reveal')
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.disconnect()
          }
        })
      },
      { threshold: 0.01, rootMargin: '0px 0px -12px 0px' },
    )

    observer.observe(el)
    el._revealObserver = observer
  },
  unmounted(el) {
    el._revealObserver?.disconnect()
  },
}
