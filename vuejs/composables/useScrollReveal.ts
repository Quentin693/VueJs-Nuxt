export const useScrollReveal = () => {
  const observeElements = () => {
    if (typeof window === 'undefined') return

    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-fade, .reveal-rotate, .img-reveal, .line-animate, .char-reveal, .circle-draw, .section-wipe'

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    const elements = document.querySelectorAll(selectors)
    elements.forEach((el) => observer.observe(el))

    return observer
  }

  onMounted(() => {
    nextTick(() => {
      setTimeout(observeElements, 100)
    })
  })
}

export const useParallax = () => {
  const handleScroll = () => {
    if (typeof window === 'undefined') return

    const elements = document.querySelectorAll('.parallax')
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect()
      const speed = parseFloat((el as HTMLElement).dataset.speed || '0.5')
      const yPos = -(rect.top * speed)
      ;(el as HTMLElement).style.transform = `translateY(${yPos}px)`
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
}
