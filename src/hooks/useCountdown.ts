import { useEffect, useState } from 'react'

export type CountdownParts = {
  days: number
  hours: number
  minutes: number
  seconds: number
  isComplete: boolean
}

/** Target: 21 February 2027 00:00:00 Asia/Kolkata (IST, UTC+5:30) */
const WEDDING_UTC_MS = Date.UTC(2027, 1, 20, 18, 30, 0)

function getParts(now: number): CountdownParts {
  const diff = Math.max(0, WEDDING_UTC_MS - now)
  const isComplete = diff === 0

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds, isComplete }
}

export function useCountdown(): CountdownParts {
  const [parts, setParts] = useState<CountdownParts>(() => getParts(Date.now()))

  useEffect(() => {
    if (parts.isComplete) return

    const id = window.setInterval(() => {
      setParts(getParts(Date.now()))
    }, 1000)

    return () => window.clearInterval(id)
  }, [parts.isComplete])

  return parts
}
