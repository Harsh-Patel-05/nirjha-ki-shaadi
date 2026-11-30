import { motion } from 'motion/react'
import { OrnamentDivider } from './decorations/Ornaments'
import { AnimatedImage } from './effects/AnimatedImage'
import { ScrollFloat } from './effects/ScrollFloat'
import { ShinyText } from './effects/ShinyText'
import { TextReveal } from './effects/TextReveal'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Introduction.css'

export function Introduction() {
  const { ref, inView } = useInView<HTMLElement>()
  const reduced = useReducedMotion()

  return (
    <section
      className="introduction section"
      id="introduction"
      ref={ref}
      aria-labelledby="intro-heading"
    >
      <div className="introduction__texture" aria-hidden="true" />
      <div className="section__inner introduction__inner">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-label">
            <ShinyText>Our Beginning</ShinyText>
          </p>
          <OrnamentDivider />
          <TextReveal
            as="h2"
            id="intro-heading"
            className="introduction__quote"
            text="Two hearts, two families, and a beautiful journey beginning together."
          />
          <ScrollFloat speed={18}>
            <AnimatedImage
              src="./images/wedding-kalash.jpg"
              alt="Traditional wedding kalash illustration"
              variant="float"
              className="introduction__art"
            />
          </ScrollFloat>
          <motion.p
            className="introduction__body"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
            With the blessings of our families, we invite you to join us in
            celebrating the wedding festivities of{' '}
            <em>Jhanvi &amp; Nirmal</em>.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
