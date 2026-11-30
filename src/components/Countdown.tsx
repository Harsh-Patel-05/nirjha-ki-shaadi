import { AnimatePresence, motion } from 'motion/react'
import { GoldParticles } from './decorations/GoldParticles'
import { OrnamentDivider } from './decorations/Ornaments'
import { BorderBeam } from './effects/BorderBeam'
import { ShinyText } from './effects/ShinyText'
import { SparkleBurst } from './decorations/SparkleBurst'
import { useCountdown } from '../hooks/useCountdown'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Countdown.css'

function DigitBox({
  value,
  label,
  reduced,
  delay = 0,
  inView,
}: {
  value: number
  label: string
  reduced: boolean
  delay?: number
  inView: boolean
}) {
  const display = String(value).padStart(2, '0')

  return (
    <motion.div
      className="countdown__unit"
      initial={reduced ? false : { opacity: 0, y: 20, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="countdown__box" aria-hidden="true">
        <BorderBeam size={40} duration={6} delay={delay} />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            className="countdown__number"
            initial={reduced ? false : { y: 16, opacity: 0, filter: 'blur(4px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={reduced ? undefined : { y: -16, opacity: 0, filter: 'blur(4px)' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="countdown__label">{label}</span>
    </motion.div>
  )
}

export function Countdown() {
  const { days, hours, minutes, seconds, isComplete } = useCountdown()
  const { ref, inView } = useInView<HTMLElement>()
  const reduced = useReducedMotion()

  return (
    <section
      className="countdown section"
      id="countdown"
      ref={ref}
      aria-labelledby="countdown-heading"
    >
      <div className="countdown__glow" aria-hidden="true" />
      <GoldParticles count={14} />

      <div className="section__inner countdown__inner">
        <motion.div
          className="countdown__panel"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85 }}
        >
          <p className="section-label">
            <ShinyText>Counting Down</ShinyText>
          </p>
          <h2 id="countdown-heading" className="section-heading">
            Until We Celebrate
          </h2>
          <OrnamentDivider />

          {isComplete ? (
            <div className="countdown__complete-wrap">
              <SparkleBurst count={16} active />
              <p className="countdown__complete" role="status">
                The celebrations have begun — with love &amp; blessings.
              </p>
            </div>
          ) : (
            <div
              className="countdown__grid"
              role="timer"
              aria-live="polite"
              aria-atomic="true"
              aria-label={`Countdown to wedding: ${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds`}
            >
              <DigitBox value={days} label="Days" reduced={reduced} delay={0.1} inView={inView} />
              <span className="countdown__sep" aria-hidden="true">
                :
              </span>
              <DigitBox value={hours} label="Hours" reduced={reduced} delay={0.2} inView={inView} />
              <span className="countdown__sep" aria-hidden="true">
                :
              </span>
              <DigitBox value={minutes} label="Minutes" reduced={reduced} delay={0.3} inView={inView} />
              <span className="countdown__sep" aria-hidden="true">
                :
              </span>
              <DigitBox value={seconds} label="Seconds" reduced={reduced} delay={0.4} inView={inView} />
            </div>
          )}

          <motion.p
            className="countdown__target"
            animate={
              reduced || !inView
                ? undefined
                : { opacity: [0.75, 1, 0.75] }
            }
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <time dateTime="2027-02-21">21 February 2027</time>
            <span className="countdown__tz"> · India Standard Time</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
