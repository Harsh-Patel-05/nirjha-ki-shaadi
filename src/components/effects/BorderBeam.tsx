import type { CSSProperties } from 'react'
import './BorderBeam.css'

type Props = {
  className?: string
  size?: number
  duration?: number
  colorFrom?: string
  colorTo?: string
  delay?: number
}

/** Magic UI–inspired animated border beam */
export function BorderBeam({
  className = '',
  size = 80,
  duration = 8,
  colorFrom = '#E5CD91',
  colorTo = '#641B2E',
  delay = 0,
}: Props) {
  return (
    <div
      className={`border-beam ${className}`}
      style={
        {
          '--beam-size': `${size}px`,
          '--beam-duration': `${duration}s`,
          '--beam-from': colorFrom,
          '--beam-to': colorTo,
          '--beam-delay': `${delay}s`,
        } as CSSProperties
      }
      aria-hidden="true"
    />
  )
}
