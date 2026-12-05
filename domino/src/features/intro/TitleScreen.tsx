import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Bulbs, Tile } from '@/features/domino/art'
import { Logo } from '@/features/domino/door/Logo'
import { splashDown } from '@/lib/miniapp'
import { clack, knock } from '@/lib/sound'
import { cn } from '@/lib/utils'

type Step = 'waiting' | 'falling' | 'titled' | 'lifting'

/** The run of tiles standing on end, left to right: each one's numbers. */
const RUN: readonly (readonly [number, number])[] = [
  [6, 6],
  [6, 3],
  [3, 5],
  [5, 1],
  [1, 4],
  [4, 2],
  [2, 2],
]
/** ms between one tile falling and the next. */
const STEP = 110
const FALL = 260
/** ms after the tap. */
const TITLE = RUN.length * STEP + FALL + 120
const LIFT = TITLE + 1050
const DONE = LIFT + 650

/**
 * The attract screen, once the app's splash has loaded the game: the terrazzo under the
 * string of bulbs, the title only a ghost above a run of tiles standing on end. A tap
 * pushes the first; they fall one into the next with a click each, the title stamps down
 * with a knock, and the whole scene lifts off the front door waiting behind it.
 */
export function TitleScreen({ onPeel, onDone }: { onPeel: () => void; onDone: () => void }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState<Step>('waiting')
  const timers = useRef<number[]>([])

  useEffect(() => {
    splashDown()
    const pending = timers.current
    return () => {
      for (const t of pending) window.clearTimeout(t)
    }
  }, [])

  const tap = () => {
    if (step !== 'waiting') return
    const after = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, reduced ? Math.min(ms, 300) : ms))
    setStep('falling')
    RUN.forEach((_, i) => {
      after(i * STEP + FALL * 0.8, () => {
        clack(i === RUN.length - 1)
      })
    })
    after(TITLE, () => {
      setStep('titled')
      knock()
    })
    after(LIFT, () => {
      setStep('lifting')
      onPeel()
    })
    after(DONE, onDone)
  }

  const fallen = step !== 'waiting'
  const titled = step === 'titled' || step === 'lifting'

  return (
    <m.button
      type="button"
      aria-label="اضغط للبدء"
      onClick={tap}
      initial={false}
      animate={{ y: step === 'lifting' ? '-105%' : '0%' }}
      transition={{ duration: reduced ? 0.2 : 0.62, ease: [0.55, 0.06, 0.68, 0.19] }}
      className={cn('fixed inset-0 z-70 block overflow-hidden palace-ground', step === 'lifting' && 'pointer-events-none')}
    >
      <Bulbs className="live absolute inset-x-0 top-[calc(var(--safe-top)+0.5rem)] mx-auto h-16 w-full max-w-md" />
      <div className="flex h-full flex-col items-center px-4 pt-safe-20 pb-safe-6">
        <m.div
          className="shrink-0"
          initial={false}
          animate={titled ? { scale: [1.9, 0.94, 1], opacity: 1 } : { scale: 1, opacity: 0.16 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Logo className="text-56" />
        </m.div>
        <div dir="ltr" className="relative flex min-h-0 w-full max-w-sm flex-1 items-center justify-center gap-[3.2%]">
          {RUN.map(([a, b], i) => (
            <m.span
              key={`${String(a)}${String(b)}`}
              className="block w-[9.5%] origin-bottom-right"
              initial={false}
              animate={fallen ? { rotate: i === RUN.length - 1 ? 90 : 62 } : { rotate: 0 }}
              transition={fallen ? { delay: (i * STEP) / 1000, duration: FALL / 1000, ease: [0.55, 0, 0.9, 0.5] } : { duration: 0 }}
            >
              <Tile a={a} b={b} vertical className="w-full drop-shadow-[0_6px_6px_rgb(0_0_0/0.5)]" />
            </m.span>
          ))}
        </div>
        <p className={cn('mt-2 shrink-0 font-decree text-24 text-gold-lit', step === 'waiting' ? 'animate-lamp' : 'invisible')}>اضغط للبدء</p>
      </div>
    </m.button>
  )
}
