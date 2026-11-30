import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './AnimatedImage.css'

type Props = {
  src: string
  alt: string
  className?: string
  variant?: 'float' | 'fade-up' | 'scale' | 'sway' | 'parallax'
  delay?: number
  loading?: 'lazy' | 'eager'
}

export function AnimatedImage({
  src,
  alt,
  className = '',
  variant = 'fade-up',
  delay = 0,
  loading = 'lazy',
}: Props) {
  const reduced = useReducedMotion()

  const loop =
    reduced
      ? undefined
      : variant === 'float'
        ? {
            y: [0, -10, 0],
            transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' as const },
          }
        : variant === 'sway'
          ? {
              rotate: [-2, 2, -2],
              y: [0, 4, 0],
              transition: {
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut' as const,
              },
            }
          : undefined

  return (
    <motion.div
      className={`animated-image ${className}`}
      initial={
        reduced
          ? false
          : variant === 'scale'
            ? { opacity: 0, scale: 0.88 }
            : { opacity: 0, y: 24 }
      }
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className="animated-image__img"
        animate={loop}
      />
    </motion.div>
  )
}
