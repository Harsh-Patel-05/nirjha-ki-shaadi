import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Preloader.css'

const CRITICAL_ASSETS = [
  './images/wedding-mandap.jpg',
  './images/wedding-couple-floral.jpg',
  './audio/wedding-music.mp3',
]

type Phase = 'loading' | 'ready' | 'opening' | 'done'

type Props = {
  onComplete: () => void
  onOpen?: () => void
}

export function Preloader({ onComplete, onOpen }: Props) {
  const reduced = useReducedMotion()
  const doneRef = useRef(false)
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<Phase>(reduced ? 'ready' : 'loading')

  useEffect(() => {
    if (reduced) {
      setPhase('ready')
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
      setProgress((p) => (p < 90 ? p + 1 : p))
    }, 55)

    CRITICAL_ASSETS.forEach((src) => {
      if (src.endsWith('.mp3')) {
        const audio = new Audio()
        audio.preload = 'auto'
        const done = () => bump()
        audio.addEventListener('canplaythrough', done, { once: true })
        audio.addEventListener('error', done, { once: true })
        audio.src = src
        return
      }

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

    void fontsReady.then(() => {
      if (cancelled) return
      window.clearInterval(tick)
      setProgress(100)
      window.setTimeout(() => {
        if (!cancelled) setPhase('ready')
      }, 280)
    })

    return () => {
      cancelled = true
      window.clearInterval(tick)
      document.body.style.overflow = ''
    }
  }, [reduced])

  const finishOnce = () => {
    if (doneRef.current) return
    doneRef.current = true
    document.body.style.overflow = ''
    onComplete()
  }

  const openInvitation = () => {
    if (phase !== 'ready') return
    setPhase('opening')
    onOpen?.()

    window.setTimeout(() => {
      setPhase('done')
      window.setTimeout(finishOnce, 420)
    }, reduced ? 180 : 980)
  }

  const visible = phase !== 'done'

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`preloader${phase === 'opening' ? ' is-opening' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation envelope"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="preloader__glow" aria-hidden="true" />
          <div className="preloader__ornament" aria-hidden="true" />

          <motion.div
            className="preloader__envelope"
            aria-hidden="true"
            animate={
              phase === 'opening'
                ? { rotateX: -18, y: -24, opacity: 0.15 }
                : { rotateX: 0, y: 0, opacity: 1 }
            }
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="preloader__flap" />
          </motion.div>

          <motion.div
            className="preloader__seal"
            initial={{ scale: 0.88, opacity: 0 }}
            animate={
              phase === 'opening'
                ? { scale: 1.2, opacity: 0, y: -30 }
                : { scale: [1, 1.04, 1], opacity: 1, y: 0 }
            }
            transition={
              phase === 'opening'
                ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                : {
                    opacity: { duration: 0.5 },
                    scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                  }
            }
          >
            <span className="preloader__ring" aria-hidden="true" />
            <span className="preloader__ring preloader__ring--inner" aria-hidden="true" />
            <span className="preloader__mono">JN</span>
          </motion.div>

          <p className="preloader__brand">NirJha Ki Shaadi</p>
          <p className="preloader__names">Jhanvi &amp; Nirmal</p>

          {phase === 'loading' && (
            <>
              <div className="preloader__bar" aria-hidden="true">
                <span className="preloader__bar-fill" style={{ width: `${progress}%` }} />
              </div>
              <p className="preloader__hint">Preparing invitation · {Math.min(100, progress)}%</p>
            </>
          )}

          {phase === 'ready' && (
            <motion.button
              type="button"
              className="preloader__open"
              onClick={openInvitation}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Open Invitation
            </motion.button>
          )}

          {phase === 'opening' && (
            <p className="preloader__hint preloader__hint--open">Opening…</p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
