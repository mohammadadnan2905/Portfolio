import { useEffect, useRef, useCallback } from 'react'

export function useScrollReveal(enabled = true) {
  const observerRef = useRef(null)

  const setupObserver = useCallback(() => {
    if (observerRef.current) observerRef.current.disconnect()

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observerRef.current?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    const elements = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-scale'
    )
    elements.forEach((el) => observerRef.current.observe(el))
  }, [])

  useEffect(() => {
    if (!enabled) return
    // Small delay to ensure DOM is ready
    const timer = setTimeout(setupObserver, 100)
    return () => {
      clearTimeout(timer)
      if (observerRef.current) observerRef.current.disconnect()
    }
  }, [enabled, setupObserver])

  return observerRef
}
