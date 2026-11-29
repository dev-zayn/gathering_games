import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Logo } from '@/features/door/Logo'
import { Curtains } from '@/features/most-likely/art/Curtains'
import { Spotlights } from '@/features/most-likely/art/Spotlights'
import { Portrait } from '@/features/most-likely/cards/Portrait'
import { haptic, splashDown } from '@/lib/miniapp'

/**
 * The title, once the app's splash has loaded the game: the stage between its
 * velvet curtains, the spotlights swinging, three contestants at the front
 * (the middle one crowned), the sign's bulbs blinking, «دوس وابدأ» breathing.
 * A tap and the whole title slides up off the front door waiting behind it.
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
      aria-label="ابدأ منو أكثر واحد"
      onClick={start}
      animate={leaving && !reduced ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.42, ease: [0.55, 0.055, 0.675, 0.19] }}
      // A button does not stretch to its insets in Safari (iOS's web view): its size is said outright.
      className="fixed inset-0 z-70 flex h-full w-full flex-col items-center justify-center gap-8 overflow-hidden stage-ground px-12 pb-safe-10"
    >
      <Spotlights />
      <Curtains />
      <Logo className="relative animate-slap" />
      <span className="relative flex items-end justify-center gap-3" dir="ltr">
        <Portrait seat={3} className="w-20 animate-pop animation-delay-200" />
        <Portrait seat={1} crowned="new" className="w-28 animate-pop animation-delay-100" />
        <Portrait seat={6} className="w-20 animate-pop animation-delay-300" />
      </span>
      <span className="relative animate-blink rounded-full border-2 border-ink bg-gold px-6 pt-1 font-display text-22 leading-snug text-ink shadow-edge-gold-deep">دوس وابدأ</span>
    </m.button>
  )
}
