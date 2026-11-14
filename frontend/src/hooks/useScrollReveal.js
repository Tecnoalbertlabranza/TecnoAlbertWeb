import { useEffect } from 'react'

/**
 * Activa las animaciones de aparición al desplazar (.reveal, .reveal-left, .reveal-right)
 * mediante IntersectionObserver, con fallback seguro si no está soportado.
 */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    if (!elements.length) return

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, deps)
}
