import type { ReactNode } from 'react'
import './ShinyText.css'

type Props = {
  children: ReactNode
  className?: string
}

/** Magic UI animated shiny text */
export function ShinyText({ children, className = '' }: Props) {
  return <span className={`shiny-text ${className}`}>{children}</span>
}
