import { useMemo, type CSSProperties } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './MarigoldRain.css'

type Props = {
  count?: number
  className?: string
}

export function MarigoldRain({ count = 10, className = '' }: Props) {
  const reduced = useReducedMotion()
  const blooms = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 8) % 94}%`,
        delay: `${(i * 0.7) % 6}s`,
        duration: `${10 + (i % 5)}s`,
        size: `${12 + (i % 4) * 4}px`,
        drift: `${((i * 11) % 30) - 15}px`,
      })),
    [count],
  )

  if (reduced) return null

  return (
    <div className={`marigold-rain ${className}`} aria-hidden="true">
      {blooms.map((b) => (
        <span
          key={b.id}
          className="marigold-rain__bloom"
          style={
            {
              left: b.left,
              width: b.size,
              height: b.size,
              animationDelay: b.delay,
              animationDuration: b.duration,
              '--drift': b.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
