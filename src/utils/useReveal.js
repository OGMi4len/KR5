import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from './navigation.js'

export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !('IntersectionObserver' in window) ||
        prefersReducedMotion()) return

    const { top } = element.getBoundingClientRect()
    if (top < window.innerHeight) return

    element.dataset.reveal = 'pending'
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.dataset.reveal = 'visible'
      observer.disconnect()
    }, { threshold: 0.12 })
    observer.observe(element)

    return () => {
      observer.disconnect()
      delete element.dataset.reveal
    }
  }, [])

  return ref
}
