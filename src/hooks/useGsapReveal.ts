import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from './useReducedMotion'

type Options = {
  y?: number
  duration?: number
  stagger?: number
  start?: string
}

/** GSAP ScrollTrigger batch reveal for child elements */
export function useGsapReveal<T extends HTMLElement>(
  childSelector: string,
  {
    y = 36,
    duration = 0.9,
    stagger = 0.12,
    start = 'top 80%',
  }: Options = {},
) {
  const ref = useRef<T>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = ref.current
    if (!root || reduced) return

    const targets = root.querySelectorAll(childSelector)
    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start,
            once: true,
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [reduced, childSelector, y, duration, stagger, start])

  return ref
}
