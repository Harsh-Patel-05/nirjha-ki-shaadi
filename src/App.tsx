import { useCallback, useEffect, useState } from 'react'
import { Blessings } from './components/Blessings'
import { Countdown } from './components/Countdown'
import { Couple } from './components/Couple'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Introduction } from './components/Introduction'
import { MusicToggle } from './components/MusicToggle'
import { Preloader } from './components/Preloader'
import { SmoothScroll } from './components/SmoothScroll'
import { Timeline } from './components/Timeline'
import { useWeddingMusic } from './hooks/useWeddingMusic'
import './App.css'

export default function App() {
  const [ready, setReady] = useState(false)
  const { muted, start, toggleMute } = useWeddingMusic()

  const onReady = useCallback(() => {
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    void start()
  }, [ready, start])

  return (
    <>
      <Preloader onComplete={onReady} />
      <SmoothScroll enabled={ready}>
        <a className="skip-link" href="#introduction">
          Skip to content
        </a>
        <MusicToggle muted={muted} visible={ready} onToggle={toggleMute} />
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
