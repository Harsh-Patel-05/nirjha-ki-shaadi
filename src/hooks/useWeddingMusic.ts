import { useCallback, useEffect, useRef, useState } from 'react'

const MUSIC_SRC = './audio/wedding-music.mp3'

export function useWeddingMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = new Audio(MUSIC_SRC)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.55
    audioRef.current = audio

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  const start = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      audio.currentTime = 0
      await audio.play()
    } catch {
      // Browser may still block; mute toggle can retry later
    }
  }, [])

  const toggleMute = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused && !audio.muted) {
      audio.muted = true
      setMuted(true)
      return
    }

    audio.muted = false
    setMuted(false)
    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        /* ignore */
      }
    }
  }, [])

  return { playing, muted, start, toggleMute }
}
