import { motion } from 'motion/react'
import { FlowerPetals } from './decorations/FlowerPetals'
import { SparkleBurst } from './decorations/SparkleBurst'
import { AnimatedImage } from './effects/AnimatedImage'
import { BorderBeam } from './effects/BorderBeam'
import { ShinyText } from './effects/ShinyText'
import {
  CornerFlourish,
  FloralBorder,
  PeacockFeather,
} from './decorations/Ornaments'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Couple.css'

export function Couple() {
  const { ref, inView } = useInView<HTMLElement>()
  const reduced = useReducedMotion()

  return (
    <section
      className="couple section"
      id="couple"
      ref={ref}
      aria-labelledby="couple-heading"
    >
      <div className="couple__atmosphere" aria-hidden="true" />
      <FlowerPetals count={10} className="couple__petals" />

      <motion.div
        className="couple__feather couple__feather--left"
        aria-hidden="true"
        animate={reduced ? undefined : { y: [0, 10, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <PeacockFeather color="#C6A15B" />
      </motion.div>
      <motion.div
        className="couple__feather couple__feather--right"
        aria-hidden="true"
        animate={reduced ? undefined : { y: [0, -8, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <PeacockFeather color="#C6A15B" />
      </motion.div>

      <div className="section__inner">
        <motion.div
          className="couple__frame"
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="couple__border" aria-hidden="true">
            <CornerFlourish className="couple__corner couple__corner--tl" color="#C6A15B" />
            <CornerFlourish className="couple__corner couple__corner--tr" color="#C6A15B" />
            <CornerFlourish className="couple__corner couple__corner--bl" color="#C6A15B" />
            <CornerFlourish className="couple__corner couple__corner--br" color="#C6A15B" />
            <BorderBeam size={70} duration={8} />
            <SparkleBurst count={8} active={inView} />
          </div>

          <p className="section-label">
            <ShinyText>The Couple</ShinyText>
          </p>
          <h2 id="couple-heading" className="visually-hidden">
            Jhanvi and Nirmal
          </h2>

          <AnimatedImage
            src="./images/wedding-couple-floral.jpg"
            alt="Decorative floral wedding garland illustration for Jhanvi and Nirmal"
            variant="scale"
            className="couple__art"
          />

          <div className="couple__names">
            <motion.span
              className="script-name couple__name"
              initial={reduced ? false : { opacity: 0, x: -24, filter: 'blur(4px)' }}
              animate={inView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : undefined}
              transition={{ duration: 0.9, delay: 0.15 }}
            >
              Jhanvi
            </motion.span>
            <motion.span
              className="couple__and"
              initial={reduced ? false : { opacity: 0, scale: 0.5 }}
              animate={
                inView
                  ? {
                      opacity: 1,
                      scale: [1, 1.15, 1],
                    }
                  : undefined
              }
              transition={{
                opacity: { duration: 0.5, delay: 0.35 },
                scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
              }}
            >
              &
            </motion.span>
            <motion.span
              className="script-name couple__name"
              initial={reduced ? false : { opacity: 0, x: 24, filter: 'blur(4px)' }}
              animate={inView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : undefined}
              transition={{ duration: 0.9, delay: 0.25 }}
            >
              Nirmal
            </motion.span>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, scaleX: 0.6 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <FloralBorder className="couple__floral" color="#C6A15B" />
          </motion.div>

          <motion.p
            className="couple__tagline"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            Two souls, one sacred promise — forever intertwined.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
