import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Preloader.css'

const CRITICAL_ASSETS = [
  '/images/wedding-toran.jpg',
  '/images/wedding-floral-corner.jpg',
]

type Props = {
  onComplete: () => void
}

export function Preloader({ onComplete }: Props) {
  const reduced = useReducedMotion()
  const doneRef = useRef(false)
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(!reduced)

  useEffect(() => {
    const finishOnce = () => {
      if (doneRef.current) return
      doneRef.current = true
      document.body.style.overflow = ''
      onComplete()
    }

    if (reduced) {
      finishOnce()
      return
    }

    document.body.style.overflow = 'hidden'

    let cancelled = false
    let loaded = 0
    const total = CRITICAL_ASSETS.length + 1

    const bump = () => {
      loaded += 1
      setProgress((p) => Math.max(p, Math.min(100, Math.round((loaded / total) * 100))))
    }

    const tick = window.setInterval(() => {
      setProgress((p) => (p < 92 ? p + 2 : p))
    }, 45)

    CRITICAL_ASSETS.forEach((src) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = bump
      img.onerror = bump
      img.src = src
    })

    const fontsReady =
      'fonts' in document
        ? document.fonts.ready.then(bump).catch(bump)
        : Promise.resolve().then(bump)

    const finish = async () => {
      await fontsReady
      await new Promise((r) => window.setTimeout(r, 1200))
      if (cancelled) return

      window.clearInterval(tick)
      setProgress(100)

      window.setTimeout(() => {
        if (cancelled) return
        setVisible(false)
        window.setTimeout(finishOnce, 500)
      }, 350)
    }

    void finish()

    return () => {
      cancelled = true
      window.clearInterval(tick)
      document.body.style.overflow = ''
    }
  }, [reduced, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading wedding invitation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="preloader__glow" aria-hidden="true" />
          <div className="preloader__ornament" aria-hidden="true" />

          <motion.div
            className="preloader__seal"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [1, 1.045, 1], opacity: 1 }}
            transition={{
              opacity: { duration: 0.5 },
              scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <span className="preloader__ring" aria-hidden="true" />
            <span className="preloader__ring preloader__ring--inner" aria-hidden="true" />
            <span className="preloader__mono">JN</span>
          </motion.div>

          <p className="preloader__brand">NirJha Ki Shaadi</p>
          <p className="preloader__names">Jhanvi &amp; Nirmal</p>

          <div className="preloader__bar" aria-hidden="true">
            <span className="preloader__bar-fill" style={{ width: `${progress}%` }} />
          </div>

          <p className="preloader__hint">
            {progress < 100 ? 'Opening invitation' : 'Welcome'} · {Math.min(100, progress)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
