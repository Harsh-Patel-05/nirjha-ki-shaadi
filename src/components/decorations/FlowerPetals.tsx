import { useMemo, type CSSProperties } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './FlowerPetals.css'

type Petal = {
  id: number
  left: string
  delay: string
  duration: string
  size: string
  drift: string
  opacity: number
  rotate: string
}

function createPetals(count: number): Petal[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 7) % 100}%`,
    delay: `${(i * 0.85) % 8}s`,
    duration: `${12 + (i % 7)}s`,
    size: `${10 + (i % 5) * 3}px`,
    drift: `${(((i * 13) % 40) - 20)}px`,
    opacity: 0.35 + (i % 5) * 0.1,
    rotate: `${(i * 47) % 360}deg`,
  }))
}

type Props = {
  count?: number
  className?: string
}

export function FlowerPetals({ count = 14, className = '' }: Props) {
  const reduced = useReducedMotion()
  const petals = useMemo(() => createPetals(count), [count])

  if (reduced) return null

  return (
    <div className={`flower-petals ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="flower-petals__petal"
          style={
            {
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              width: p.size,
              height: `calc(${p.size} * 1.35)`,
              opacity: p.opacity,
              '--drift': p.drift,
              '--start-rotate': p.rotate,
            } as CSSProperties
          }

        />
      ))}
    </div>
  )
}
