import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './TextReveal.css'

type Props = {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  id?: string
  delay?: number
}

/** Motion / Magic UI–inspired word-by-word scroll reveal */
export function TextReveal({
  text,
  as: Tag = 'p',
  className = '',
  id,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return

    const spans = el.querySelectorAll('.text-reveal__word')
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { y: '110%', opacity: 0, rotateX: 40 },
        {
          y: '0%',
          opacity: 1,
          rotateX: 0,
          duration: 0.85,
          stagger: 0.045,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        },
      )
    }, el)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll()
        .filter((t) => t.trigger === el)
        .forEach((t) => t.kill())
    }
  }, [reduced, delay, text])

  return (
    <Tag id={id} className={`text-reveal ${className}`} ref={ref as never}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="text-reveal__mask">
          <span className="text-reveal__word">{word}</span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  )
}
