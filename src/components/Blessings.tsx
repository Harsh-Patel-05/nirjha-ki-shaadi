import { motion } from 'motion/react'
import { DiyaGlow } from './decorations/DiyaGlow'
import { FlowerPetals } from './decorations/FlowerPetals'
import { GoldParticles } from './decorations/GoldParticles'
import { SparkleBurst } from './decorations/SparkleBurst'
import { AnimatedImage } from './effects/AnimatedImage'
import { BorderBeam } from './effects/BorderBeam'
import { ShinyText } from './effects/ShinyText'
import { TextReveal } from './effects/TextReveal'
import {
  CornerFlourish,
  FloralBorder,
  LotusMotif,
} from './decorations/Ornaments'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Blessings.css'

export function Blessings() {
  const { ref, inView } = useInView<HTMLElement>()
  const reduced = useReducedMotion()

  return (
    <section
      className="blessings section"
      id="blessings"
      ref={ref}
      aria-labelledby="blessings-heading"
    >
      <div className="blessings__bg" aria-hidden="true" />
      <FlowerPetals count={12} />
      <GoldParticles count={16} />

      <AnimatedImage
        src="./images/wedding-floral-corner.jpg"
        alt=""
        variant="float"
        className="blessings__corner-art blessings__corner-art--left"
      />
      <AnimatedImage
        src="./images/wedding-floral-corner.jpg"
        alt=""
        variant="float"
        className="blessings__corner-art blessings__corner-art--right"
      />

      <div className="section__inner">
        <motion.div
          className="blessings__card"
          initial={reduced ? false : { opacity: 0, y: 40, scale: 0.96 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="blessings__frame" aria-hidden="true">
            <CornerFlourish className="blessings__corner blessings__corner--tl" color="#C6A15B" />
            <CornerFlourish className="blessings__corner blessings__corner--tr" color="#C6A15B" />
            <CornerFlourish className="blessings__corner blessings__corner--bl" color="#C6A15B" />
            <CornerFlourish className="blessings__corner blessings__corner--br" color="#C6A15B" />
            <BorderBeam size={85} duration={9} colorFrom="#E5CD91" colorTo="#641B2E" />
            <SparkleBurst count={14} active={inView} />
          </div>

          <AnimatedImage
            src="./images/wedding-mandap.jpg"
            alt="Royal wedding mandap illustration"
            variant="scale"
            className="blessings__mandap"
          />

          <div className="blessings__diyas" aria-hidden="true">
            <DiyaGlow className="blessings__diya" />
            <motion.div
              animate={reduced ? undefined : { scale: [1, 1.08, 1], rotate: [0, 4, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <LotusMotif className="blessings__lotus" color="#C6A15B" />
            </motion.div>
            <DiyaGlow className="blessings__diya" />
          </div>

          <TextReveal
            as="h2"
            id="blessings-heading"
            className="blessings__quote"
            text="Your presence and blessings will make our celebrations even more special."
            delay={0.1}
          />

          <FloralBorder className="blessings__divider" color="#C6A15B" />

          <motion.p
            className="blessings__message"
            initial={reduced ? false : { opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            We look forward to celebrating these beautiful moments with you.
          </motion.p>

          <motion.p
            className="blessings__closing"
            initial={reduced ? false : { opacity: 0, letterSpacing: '0.5em' }}
            animate={inView ? { opacity: 1, letterSpacing: '0.32em' } : undefined}
            transition={{ duration: 1, delay: 0.45 }}
          >
            <ShinyText>With Love & Blessings</ShinyText>
          </motion.p>

          <motion.p
            className="script-name blessings__names"
            initial={reduced ? false : { opacity: 0, y: 20, filter: 'blur(5px)' }}
            animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
            transition={{ duration: 1, delay: 0.55 }}
          >
            Jhanvi &amp; Nirmal
          </motion.p>

          <motion.p
            className="blessings__brand"
            initial={reduced ? false : { opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            NirJha Ki Shaadi
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
