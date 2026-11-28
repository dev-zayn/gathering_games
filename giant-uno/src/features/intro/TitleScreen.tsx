import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { CardFan } from '@/features/door/CardFan'
import { haptic, splashDown } from '@/lib/miniapp'

/**
 * The title, once the app's splash has loaded the game: a hand of cards fans
 * open on the red table, the name is slapped down over it, «دوس وابدأ»
 * breathes. A tap and the whole title slides up off the front door waiting
 * behind it.
 */
export function TitleScreen({ onLift, onDone }: { onLift: () => void; onDone: () => void }) {
  const reduced = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    splashDown()
    const pending = timers.current
    return () => {
      for (const t of pending) window.clearTimeout(t)
    }
  }, [])

  const start = () => {
    if (leaving) return
    setLeaving(true)
    haptic('medium')
    onLift()
    timers.current.push(window.setTimeout(onDone, reduced ? 120 : 420))
  }

  return (
    <m.button
      type="button"
      aria-label="ابدأ بقت وحدة!"
      onClick={start}
      animate={leaving && !reduced ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.42, ease: [0.55, 0.055, 0.675, 0.19] }}
      // A button does not stretch to its insets in Safari (iOS's web view): its size is said outright.
      className="fixed inset-0 z-70 flex h-full w-full flex-col items-center justify-center gap-8 overflow-hidden table-ground px-6 pb-safe-10"
    >
      <span className="animate-pop">
        <CardFan ids={[9, 46, 65, 102, 19]} className="w-60" />
      </span>
      <span className="animate-slap font-display text-72 leading-none text-gold ink-outline">بقت وحدة!</span>
      <span className="animate-blink rounded-full border-2 border-ink bg-cream px-5 pt-1 font-display text-22 leading-snug text-ink shadow-hard">دوس وابدأ</span>
    </m.button>
  )
}
