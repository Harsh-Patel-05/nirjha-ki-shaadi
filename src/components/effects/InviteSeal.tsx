import { motion, AnimatePresence } from 'motion/react'
import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import './InviteSeal.css'

type Props = {
  onComplete?: () => void
}

/** Cinematic wedding invite seal open (React Bits / Motion Sites inspired) */
export function InviteSeal({ onComplete }: Props) {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(!reduced)

  useEffect(() => {
    if (reduced) {
      onComplete?.()
      return
    }

    const openTimer = window.setTimeout(() => setOpen(true), 900)
    const hideTimer = window.setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 2400)

    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(hideTimer)
    }
  }, [reduced, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="invite-seal"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="invite-seal__panel invite-seal__panel--left" data-open={open} />
          <div className="invite-seal__panel invite-seal__panel--right" data-open={open} />
          <motion.div
            className="invite-seal__wax"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{
              scale: open ? 1.35 : 1,
              opacity: open ? 0 : 1,
              rotate: open ? 12 : 0,
            }}
            transition={{ duration: 0.85, delay: open ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="invite-seal__mono">JN</span>
            <span className="invite-seal__ring" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
