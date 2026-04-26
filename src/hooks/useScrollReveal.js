import { useEffect, useRef, useState } from 'react'

/**
 * Observe a single element; returns [ref, isVisible].
 * Unobserves after first trigger so animation only plays once.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const threshold = options.threshold ?? 0.15
    const rootMargin = options.rootMargin ?? '0px 0px -50px 0px'

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin])

  return [ref, isVisible]
}

/**
 * Observe all direct .fade-in-section children of the returned ref.
 * Adds 'is-visible' class to each child when it enters the viewport.
 */
export function useScrollRevealChildren(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const parent = ref.current
    if (!parent) return

    const children = parent.querySelectorAll('.fade-in-section')
    if (!children.length) return

    const threshold = options.threshold ?? 0.1
    const rootMargin = options.rootMargin ?? '0px 0px -30px 0px'

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    children.forEach((child) => observer.observe(child))
    return () => observer.disconnect()
  }, [options.threshold, options.rootMargin])

  return ref
}

export default useScrollReveal
