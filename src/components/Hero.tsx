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

type Props = {
  ready?: boolean
}

export function Hero({ ready = false }: Props) {
  const reduced = useReducedMotion()
  const play = reduced || ready
  const base = reduced ? 0 : 0.12

  const fadeUp = (delay: number) =>
    !play
      ? { initial: { opacity: 0 }, animate: { opacity: 0 } }
      : reduced
        ? { initial: false, animate: { opacity: 1 } }
        : {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: {
              duration: 0.9,
              delay: base + delay,
              ease: [0.22, 1, 0.36, 1] as const,
            },
          }

  return (
    <header className="hero" id="top">
      <div className="hero__atmosphere" aria-hidden="true" />

      {play && (
        <motion.div
          className="hero__toran"
          aria-hidden="true"
          initial={reduced ? false : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: base, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatedImage
            src="/images/wedding-toran.jpg"
            alt=""
            variant="sway"
            loading="eager"
            className="hero__toran-img"
          />
        </motion.div>
      )}

      <ScrollFloat speed={20} className="hero__arch-wrap">
        <div className="hero__arch" aria-hidden="true" />
      </ScrollFloat>

      {play && (
        <>
          <AnimatedImage
            src="/images/wedding-floral-corner.jpg"
            alt=""
            variant="float"
            className="hero__corner-art hero__corner-art--tl"
            loading="eager"
          />
          <AnimatedImage
            src="/images/wedding-floral-corner.jpg"
            alt=""
            variant="float"
            className="hero__corner-art hero__corner-art--tr"
            loading="eager"
          />
        </>
      )}

      <div className="hero__mandala hero__mandala--left" aria-hidden="true">
        <MandalaRing color="#C6A15B" />
      </div>
      <div className="hero__mandala hero__mandala--right" aria-hidden="true">
        <MandalaRing color="#C6A15B" />
      </div>

      {play && (
        <>
          <motion.div
            className="hero__hang hero__hang--left"
            aria-hidden="true"
            animate={reduced ? undefined : { rotate: [-2, 2, -2], y: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <HangingFloral color="#C6A15B" />
          </motion.div>
          <motion.div
            className="hero__hang hero__hang--right"
            aria-hidden="true"
            animate={reduced ? undefined : { rotate: [2, -2, 2], y: [0, 4, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          >
            <HangingFloral color="#C6A15B" />
          </motion.div>
          <FlowerPetals count={10} />
          <GoldParticles count={12} />
        </>
      )}

      <motion.div
        className="hero__diya hero__diya--left"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ delay: play ? base + 0.9 : 0, duration: 0.7 }}
      >
        <DiyaGlow />
      </motion.div>
      <motion.div
        className="hero__diya hero__diya--right"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ delay: play ? base + 1 : 0, duration: 0.7 }}
      >
        <DiyaGlow />
      </motion.div>

      <motion.div
        className="hero__frame"
        initial={reduced ? false : { opacity: 0, scale: 0.96 }}
        animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
        transition={{ duration: 1.1, delay: base, ease: [0.22, 1, 0.36, 1] }}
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
              animate={
                play
                  ? { pathLength: 1, opacity: 0.85 }
                  : { pathLength: 0, opacity: 0.3 }
              }
              transition={{
                duration: 1.6,
                delay: base + 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </svg>
          {play && (
            <BorderBeam
              size={70}
              duration={11}
              delay={0.2}
              colorFrom="#E5CD91"
              colorTo="#C6A15B"
            />
          )}
          <CornerFlourish className="hero__corner hero__corner--tl" color="#C6A15B" />
          <CornerFlourish className="hero__corner hero__corner--tr" color="#C6A15B" />
          <CornerFlourish className="hero__corner hero__corner--bl" color="#C6A15B" />
          <CornerFlourish className="hero__corner hero__corner--br" color="#C6A15B" />
          {play && <SparkleBurst count={8} className="hero__sparkles" />}
        </div>

        <div className="hero__content">
          <motion.p className="hero__eyebrow" {...fadeUp(0.15)}>
            <ShinyText>Together with their families</ShinyText>
          </motion.p>

          <motion.h1
            className="hero__title"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 1,
              delay: base + 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            NirJha Ki Shaadi
          </motion.h1>

          <motion.div
            className="hero__names"
            initial={{ opacity: 0 }}
            animate={{ opacity: play ? 1 : 0 }}
            transition={{ duration: 0.6, delay: base + 0.45 }}
          >
            <motion.span
              className="script-name hero__bride"
              initial={reduced ? false : { opacity: 0, x: -20 }}
              animate={play ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{
                duration: 0.9,
                delay: base + 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Jhanvi
            </motion.span>
            <motion.span
              className="hero__ampersand"
              initial={reduced ? false : { opacity: 0, scale: 0.6 }}
              animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.6, delay: base + 0.7 }}
            >
              &
            </motion.span>
            <motion.span
              className="script-name hero__groom"
              initial={reduced ? false : { opacity: 0, x: 20 }}
              animate={play ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{
                duration: 0.9,
                delay: base + 0.62,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Nirmal
            </motion.span>
          </motion.div>

          <motion.p className="hero__invite" {...fadeUp(0.85)}>
            Invite you to celebrate their wedding
          </motion.p>

          <motion.div className="hero__date-block" {...fadeUp(1)}>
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
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ delay: base + 1.25, duration: 0.7 }}
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="hero__scroll-icon" size={18} strokeWidth={1.5} />
      </motion.a>
    </header>
  )
}
