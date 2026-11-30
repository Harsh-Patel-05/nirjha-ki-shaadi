import { useCallback, useState } from 'react'
import { Blessings } from './components/Blessings'
import { Countdown } from './components/Countdown'
import { Couple } from './components/Couple'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Introduction } from './components/Introduction'
import { Preloader } from './components/Preloader'
import { SmoothScroll } from './components/SmoothScroll'
import { Timeline } from './components/Timeline'
import './App.css'

export default function App() {
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])

  return (
    <>
      <Preloader onComplete={onReady} />
      <SmoothScroll enabled={ready}>
        <a className="skip-link" href="#introduction">
          Skip to content
        </a>
        <div className={`invitation-shell${ready ? ' is-ready' : ''}`}>
          <main className="invitation">
            <Hero ready={ready} />
            <Introduction />
            <Timeline />
            <Couple />
            <Countdown />
            <Blessings />
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    </>
  )
}
