import { useReducedMotion } from '../../hooks/useReducedMotion'
import './DiyaGlow.css'

type Props = {
  className?: string
}

export function DiyaGlow({ className = '' }: Props) {
  const reduced = useReducedMotion()

  return (
    <div
      className={`diya-glow ${reduced ? 'diya-glow--static' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 72" className="diya-glow__svg">
        <ellipse cx="32" cy="58" rx="22" ry="6" fill="#C6A15B" opacity="0.2" />
        <path
          d="M12 48 C14 58, 22 64, 32 64 C42 64, 50 58, 52 48 Z"
          fill="#641B2E"
          opacity="0.85"
        />
        <path
          d="M16 48 H48 C46 40, 40 36, 32 36 C24 36, 18 40, 16 48Z"
          fill="#C6A15B"
        />
        <path
          className="diya-glow__flame"
          d="M32 34 C28 26, 30 16, 32 10 C34 16, 36 26, 32 34Z"
          fill="#E8B84A"
        />
        <path
          className="diya-glow__flame-inner"
          d="M32 30 C30 24, 31 18, 32 14 C33 18, 34 24, 32 30Z"
          fill="#FFF8ED"
          opacity="0.85"
        />
      </svg>
    </div>
  )
}
