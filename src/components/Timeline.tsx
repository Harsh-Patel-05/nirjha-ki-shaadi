import { motion } from 'motion/react'
import { MarigoldRain } from './decorations/MarigoldRain'
import {
  MandapArch,
  MarigoldCluster,
  MusicNotes,
  OrnamentDivider,
} from './decorations/Ornaments'
import { BorderBeam } from './effects/BorderBeam'
import { ShinyText } from './effects/ShinyText'
import { SpotlightCard } from './effects/SpotlightCard'
import { weddingEvents, type WeddingEvent } from '../data/events'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Timeline.css'

function EventIllustration({
  theme,
  reduced,
}: {
  theme: WeddingEvent['theme']
  reduced: boolean
}) {
  const float = reduced
    ? {}
    : {
        animate: { y: [0, -5, 0] },
        transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
      }

  switch (theme) {
    case 'sangeet':
      return (
        <motion.div
          className="timeline-card__icon-wrap"
          animate={reduced ? undefined : { rotate: [0, -6, 6, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MusicNotes className="timeline-card__icon" color="currentColor" />
        </motion.div>
      )
    case 'mandap':
      return (
        <motion.div className="timeline-card__icon-wrap" {...float}>
          <MandapArch className="timeline-card__icon" color="currentColor" />
        </motion.div>
      )
    case 'ganesh':
      return (
        <motion.div
          className="timeline-card__icon-wrap timeline-card__icon-wrap--photo"
          animate={
            reduced
              ? undefined
              : { scale: [1, 1.04, 1], y: [0, -4, 0] }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="./images/wedding-kalash.jpg"
            alt=""
            className="timeline-card__photo"
            loading="lazy"
          />
          <span className="visually-hidden">Kalash illustration</span>
        </motion.div>
      )
    case 'haldi':
      return (
        <motion.div
          className="timeline-card__icon-wrap"
          animate={reduced ? undefined : { rotate: [0, 4, -4, 0], y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MarigoldCluster className="timeline-card__icon" color="currentColor" />
        </motion.div>
      )
    case 'wedding':
      return (
        <motion.div
          className="timeline-card__icon-wrap timeline-card__icon-wrap--photo"
          animate={reduced ? undefined : { scale: [1, 1.04, 1], y: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="./images/wedding-mandap.jpg"
            alt=""
            className="timeline-card__photo"
            loading="lazy"
          />
          <span className="visually-hidden">Mandap illustration</span>
        </motion.div>
      )
  }
}

function EventCard({
  event,
  index,
  reduced,
}: {
  event: WeddingEvent
  index: number
  reduced: boolean
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 })
  const side = index % 2 === 0 ? 'left' : 'right'
  const fromX = side === 'left' ? -40 : 40

  return (
    <div ref={ref}>
    <motion.article
      className={`timeline-card timeline-card--${event.theme} timeline-card--${side}${
        event.highlight ? ' timeline-card--highlight' : ''
      }`}
      initial={reduced ? false : { opacity: 0, x: fromX, y: 24 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : undefined}
      transition={{
        duration: 0.8,
        delay: reduced ? 0 : 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduced
          ? undefined
          : { y: -4, transition: { duration: 0.3 } }
      }
    >
      <div className="timeline-card__marker" aria-hidden="true">
        <motion.span
          className="timeline-card__dot"
          animate={
            inView && !reduced
              ? { scale: [1, 1.25, 1], boxShadow: ['0 0 0 4px rgba(198,161,91,0.15)', '0 0 0 8px rgba(198,161,91,0.08)', '0 0 0 4px rgba(198,161,91,0.15)'] }
              : undefined
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
        />
      </div>
      <SpotlightCard className="timeline-card__spotlight">
        <div className="timeline-card__body">
          {event.theme === 'haldi' && (
            <MarigoldRain count={6} className="timeline-card__rain" />
          )}
          {event.highlight && (
            <BorderBeam
              size={70}
              duration={7}
              colorFrom="#E5CD91"
              colorTo="#641B2E"
            />
          )}
          <div className="timeline-card__visual" aria-hidden="true">
            <EventIllustration theme={event.theme} reduced={reduced} />
          </div>
          <div className="timeline-card__text">
            {event.highlight && (
              <motion.span
                className="timeline-card__badge"
                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : undefined}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                Main Celebration
              </motion.span>
            )}
            <h3 className="timeline-card__name">{event.name}</h3>
            <time className="timeline-card__date" dateTime={event.dateTime}>
              {event.dateLabel}
            </time>
            <p className="timeline-card__desc">{event.description}</p>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
    </div>
  )
}

export function Timeline() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.08 })
  const reduced = useReducedMotion()

  return (
    <section
      className="timeline section"
      id="events"
      ref={ref}
      aria-labelledby="events-heading"
    >
      <div className="timeline__bg" aria-hidden="true" />
      <div className="section__inner">
        <motion.div
          className="timeline__header"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8 }}
        >
          <p className="section-label">
            <ShinyText>Celebrations</ShinyText>
          </p>
          <h2 id="events-heading" className="section-heading">
            Wedding Festivities
          </h2>
          <OrnamentDivider />
        </motion.div>

        <div className="timeline__rail" role="list">
          <motion.div
            className="timeline__line"
            aria-hidden="true"
            initial={reduced ? false : { scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : undefined}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
          />
          {weddingEvents.map((event, index) => (
            <div key={event.id} role="listitem">
              <EventCard event={event} index={index} reduced={reduced} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
