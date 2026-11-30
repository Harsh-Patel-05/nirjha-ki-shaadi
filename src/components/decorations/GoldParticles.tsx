import { useMemo } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './GoldParticles.css'

type Particle = {
  id: number
  left: string
  top: string
  size: string
  delay: string
  duration: string
}

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 23 + 5) % 96}%`,
    top: `${(i * 31 + 8) % 90}%`,
    size: `${2 + (i % 3)}px`,
    delay: `${(i * 0.4) % 5}s`,
    duration: `${4 + (i % 5)}s`,
  }))
}

type Props = {
  count?: number
  className?: string
}

export function GoldParticles({ count = 18, className = '' }: Props) {
  const reduced = useReducedMotion()
  const particles = useMemo(() => createParticles(count), [count])

  if (reduced) return null

  return (
    <div className={`gold-particles ${className}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="gold-particles__dot"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  )
}
