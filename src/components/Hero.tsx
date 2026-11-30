import { motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { DiyaGlow } from './decorations/DiyaGlow'
import { FlowerPetals } from './decorations/FlowerPetals'
import { GoldParticles } from './decorations/GoldParticles'
import { SparkleBurst } from './decorations/SparkleBurst'
import { AnimatedImage } from './effects/AnimatedImage'
import { BorderBeam } from './effects/BorderBeam'
import { ScrollFloat } from './effects/ScrollFloat'
import { ShinyText } from './effects/ShinyText'
import {
  CornerFlourish,
  HangingFloral,
  MandalaRing,
} from './decorations/Ornaments'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Hero.css'

export function Hero() {
  const reduced = useReducedMotion()
  const base = reduced ? 0 : 1.7

  const fadeUp = (delay: number) =>
    reduced
      ? { initial: false, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 1,
            delay: base + delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        }

  return (
    <header className="hero" id="top">
      <div className="hero__atmosphere" aria-hidden="true" />

      <motion.div
        className="hero__toran"
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: base, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatedImage
          src="./images/wedding-toran.jpg"
          alt=""
          variant="sway"
          loading="eager"
          className="hero__toran-img"
        />
      </motion.div>

      <ScrollFloat speed={28} className="hero__arch-wrap">
        <motion.div
          className="hero__arch"
          aria-hidden="true"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: base, ease: [0.22, 1, 0.36, 1] }}
        />
      </ScrollFloat>

      <AnimatedImage
        src="./images/wedding-floral-corner.jpg"
        alt=""
        variant="float"
        className="hero__corner-art hero__corner-art--tl"
        loading="eager"
      />
      <AnimatedImage
        src="./images/wedding-floral-corner.jpg"
        alt=""
        variant="float"
        className="hero__corner-art hero__corner-art--tr"
        loading="eager"
      />
      <AnimatedImage
        src="./images/wedding-floral-corner.jpg"
        alt=""
        variant="float"
        className="hero__corner-art hero__corner-art--bl"
        loading="eager"
      />
      <AnimatedImage
        src="./images/wedding-floral-corner.jpg"
        alt=""
        variant="float"
        className="hero__corner-art hero__corner-art--br"
        loading="eager"
      />

      <motion.div
        className="hero__mandala hero__mandala--left"
        aria-hidden="true"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      >
        <MandalaRing color="#C6A15B" />
      </motion.div>
      <motion.div
        className="hero__mandala hero__mandala--right"
        aria-hidden="true"
        animate={reduced ? undefined : { rotate: -360 }}
        transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
      >
        <MandalaRing color="#C6A15B" />
      </motion.div>

      <motion.div
        className="hero__hang hero__hang--left"
        aria-hidden="true"
        animate={
          reduced ? undefined : { rotate: [-2.5, 2.5, -2.5], y: [0, 4, 0] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <HangingFloral color="#C6A15B" />
      </motion.div>
      <motion.div
        className="hero__hang hero__hang--right"
        aria-hidden="true"
        animate={
          reduced ? undefined : { rotate: [2.5, -2.5, 2.5], y: [0, 5, 0] }
        }
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.4,
        }}
      >
        <HangingFloral color="#C6A15B" />
      </motion.div>

      <FlowerPetals count={22} />
      <GoldParticles count={28} />

      <motion.div
        className="hero__diya hero__diya--left"
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: base + 1.4, duration: 0.9 }}
      >
        <DiyaGlow />
      </motion.div>
      <motion.div
        className="hero__diya hero__diya--right"
        aria-hidden="true"
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: base + 1.55, duration: 0.9 }}
      >
        <DiyaGlow />
      </motion.div>

      <motion.div
        className="hero__frame"
        initial={reduced ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.4,
          delay: base,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="hero__frame-border" aria-hidden="true">
          <svg
            className="hero__border-draw"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <motion.rect
              x="1"
              y="1"
              width="98"
              height="98"
              fill="none"
              stroke="#C6A15B"
              strokeWidth="0.4"
              initial={reduced ? false : { pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{
                duration: 2.2,
                delay: base + 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </svg>
          <BorderBeam size={90} duration={9} delay={0.4} />
          <CornerFlourish className="hero__corner hero__corner--tl" color="#C6A15B" />
          <CornerFlourish className="hero__corner hero__corner--tr" color="#C6A15B" />
          <CornerFlourish className="hero__corner hero__corner--bl" color="#C6A15B" />
          <CornerFlourish className="hero__corner hero__corner--br" color="#C6A15B" />
          <SparkleBurst count={12} className="hero__sparkles" />
        </div>

        <div className="hero__content">
          <motion.p className="hero__eyebrow" {...fadeUp(0.2)}>
            <ShinyText>Together with their families</ShinyText>
          </motion.p>

          <motion.h1
            className="hero__title"
            initial={
              reduced
                ? false
                : { opacity: 0, y: 24, letterSpacing: '0.12em' }
            }
            animate={{ opacity: 1, y: 0, letterSpacing: '0.04em' }}
            transition={{
              duration: 1.15,
              delay: base + 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            NirJha Ki Shaadi
          </motion.h1>

          <motion.div
            className="hero__names"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: base + 0.7 }}
          >
            <motion.span
              className="script-name hero__bride"
              initial={
                reduced ? false : { opacity: 0, x: -30, filter: 'blur(6px)' }
              }
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 1.1,
                delay: base + 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Jhanvi
            </motion.span>
            <motion.span
              className="hero__ampersand"
              initial={
                reduced ? false : { opacity: 0, scale: 0.4, rotate: -20 }
              }
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                duration: 0.8,
                delay: base + 1.05,
                type: 'spring',
                stiffness: 120,
              }}
            >
              &
            </motion.span>
            <motion.span
              className="script-name hero__groom"
              initial={
                reduced ? false : { opacity: 0, x: 30, filter: 'blur(6px)' }
              }
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 1.1,
                delay: base + 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Nirmal
            </motion.span>
          </motion.div>

          <motion.p className="hero__invite" {...fadeUp(1.15)}>
            Invite you to celebrate their wedding
          </motion.p>

          <motion.div className="hero__date-block" {...fadeUp(1.35)}>
            <span className="hero__date-rule" aria-hidden="true" />
            <time className="hero__date" dateTime="2027-02-21">
              21 February 2027
            </time>
            <span className="hero__date-rule" aria-hidden="true" />
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#introduction"
        className="hero__scroll"
        aria-label="Scroll to explore the invitation"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: base + 1.9, duration: 0.8 }}
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="hero__scroll-icon" size={18} strokeWidth={1.5} />
      </motion.a>
    </header>
  )
}
