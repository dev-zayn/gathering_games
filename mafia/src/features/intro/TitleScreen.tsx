import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { CardFan } from '@/features/door/CardFan'
import { Logo } from '@/features/door/Logo'
import { Moon } from '@/features/mafia/art/Moon'
import { Rain } from '@/features/mafia/art/Rain'
import { Skyline } from '@/features/mafia/art/Skyline'
import { haptic, splashDown } from '@/lib/miniapp'

/**
 * The title, once the app's splash has loaded the game: rain over the city at
 * night, the moon, three cards dealt face down but one, the name in red neon,
 * «دوس وابدأ» breathing. A tap and the whole title slides up off the front
 * door waiting behind it.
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
      aria-label="ابدأ المافيا"
      onClick={start}
      animate={leaving && !reduced ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.42, ease: [0.55, 0.055, 0.675, 0.19] }}
      // A button does not stretch to its insets in Safari (iOS's web view): its size is said outright.
      className="fixed inset-0 z-70 flex h-full w-full flex-col items-center justify-center gap-6 overflow-hidden city-ground px-6 pb-safe-10"
    >
      <Moon className="absolute -top-6 start-6 size-36" />
      <Skyline className="absolute inset-x-0 bottom-0 h-44 w-full" />
      <Rain />
      <span className="relative animate-pop">
        <CardFan cards={['back', 'mafia', 'back']} className="w-52" />
      </span>
      <Logo className="relative animate-slap" />
      <span className="relative animate-blink rounded-full border-2 border-ink bg-lamp px-6 pt-1 font-display text-22 leading-snug text-ink shadow-edge-lamp-deep">دوس وابدأ</span>
    </m.button>
  )
}
