import { useMemo, type CSSProperties } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './SparkleBurst.css'

type Props = {
  count?: number
  className?: string
  active?: boolean
}

export function SparkleBurst({
  count = 12,
  className = '',
  active = true,
}: Props) {
  const reduced = useReducedMotion()
  const sparks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        angle: (i * 360) / count,
        delay: `${(i % 6) * 0.25}s`,
        dist: 28 + (i % 4) * 10,
      })),
    [count],
  )

  if (reduced || !active) return null

  return (
    <div className={`sparkle-burst ${className}`} aria-hidden="true">
      {sparks.map((s) => (
        <span
          key={s.id}
          className="sparkle-burst__dot"
          style={
            {
              '--angle': `${s.angle}deg`,
              '--dist': `${s.dist}px`,
              animationDelay: s.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
