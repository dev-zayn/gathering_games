import { useEffect, useState } from 'react'
import { sound } from '@/lib/miniapp'

/** Whole seconds left until `until` on the host's clock, ticking while there are any. */
export function useCountdown(until: number, clockOffset: number): number {
  const left = () => Math.max(0, Math.ceil((until - (Date.now() + clockOffset)) / 1000))
  const [secs, setSecs] = useState(left)

  useEffect(() => {
    const read = () => Math.max(0, Math.ceil((until - (Date.now() + clockOffset)) / 1000))
    const timer = window.setInterval(() => {
      setSecs(read())
    }, 100)
    return () => {
      window.clearInterval(timer)
    }
  }, [until, clockOffset])

  // Each second of the count heard, and the go.
  useEffect(() => {
    sound(secs > 0 ? 'tick' : 'countdown')
  }, [secs])

  return secs
}
