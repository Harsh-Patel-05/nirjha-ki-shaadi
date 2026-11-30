import { Blessings } from './components/Blessings'
import { Countdown } from './components/Countdown'
import { Couple } from './components/Couple'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Introduction } from './components/Introduction'
import { SmoothScroll } from './components/SmoothScroll'
import { Timeline } from './components/Timeline'
import { InviteSeal } from './components/effects/InviteSeal'
import './App.css'

export default function App() {
  return (
    <SmoothScroll>
      <a className="skip-link" href="#introduction">
        Skip to content
      </a>
      <InviteSeal />
      <main className="invitation">
        <Hero />
        <Introduction />
        <Timeline />
        <Couple />
        <Countdown />
        <Blessings />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
