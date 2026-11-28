import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { PixelTag } from '@/components/game/PixelTag'
import { PixelSprite } from '@/components/PixelSprite'
import { haptic, splashDown } from '@/lib/miniapp'
import { cn } from '@/lib/utils'

/**
 * The attract screen, once the app's splash has loaded the game: the tube
 * switches on into the eye, the name in neon and «PRESS START». A tap and the
 * tube collapses to a line, lifting off the front door waiting behind it.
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
    timers.current.push(window.setTimeout(onDone, reduced ? 120 : 340))
  }

  return (
    <button
      type="button"
      aria-label="ابدأ لگطها!"
      onClick={start}
      // A button does not stretch to its insets in Safari (iOS's web view): its size is said outright.
      className="fixed inset-0 z-70 flex h-full w-full justify-center bg-screen"
    >
      <div className={cn('relative flex h-full w-full max-w-md flex-col overflow-hidden', leaving ? 'animate-crt-off' : 'animate-crt-on')}>
        <div className="absolute inset-0 grid place-items-center pixel-grid grid-cell-6">
          <PixelSprite name="eye" className="size-40 animate-sprite-hop" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 scanlines" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-screen/85 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-screen via-screen/80 to-transparent" />

        <div className="relative flex items-center justify-between px-4 pt-safe-4 text-neon">
          <PixelTag className="glow-text">QUICK EYE</PixelTag>
          <PixelTag className="text-ink-soft">CREDIT 01</PixelTag>
        </div>

        <div className="relative mt-auto flex flex-col items-center gap-4 px-6 pb-safe-8">
          <p className="font-display text-32 font-extrabold text-neon glow-text">لگطها!</p>
          <PixelTag className="animate-blink text-12 text-coin glow-text">PRESS START</PixelTag>
        </div>
      </div>
    </button>
  )
}
