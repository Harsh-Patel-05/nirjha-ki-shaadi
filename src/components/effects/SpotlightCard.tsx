import { useRef, type MouseEvent, type ReactNode } from 'react'
import './SpotlightCard.css'

type Props = {
  children: ReactNode
  className?: string
}

/** Aceternity UI–inspired spotlight hover card */
export function SpotlightCard({ children, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      className={`spotlight-card ${className}`}
      onMouseMove={onMove}
    >
      <div className="spotlight-card__glow" aria-hidden="true" />
      <div className="spotlight-card__content">{children}</div>
    </div>
  )
}
