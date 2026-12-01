import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Explosion, Missile } from '@/features/fleet/art/fx'
import { Radar } from '@/features/fleet/art/props'
import { Logo } from '@/features/fleet/door/Logo'
import { splashDown } from '@/lib/miniapp'
import { boom, horn, launch } from '@/lib/sound'
import { cn } from '@/lib/utils'

type Step = 'waiting' | 'firing' | 'hit' | 'titled' | 'lifting'

/** ms after the tap. */
const HIT = 620
const TITLE = 1050
const LIFT = 2100
const DONE = 2750

/**
 * The attract screen, once the app's splash has loaded the game: the command centre's
 * radar sweeping in the dark, the title only a ghost above it. A tap fires a missile up
 * at a blip; it bursts, the title stamps down in stencil yellow with the ship's horn, and
 * the whole scene lifts off the front door waiting behind it.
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
    setStep('firing')
    launch()
    after(HIT, () => {
      setStep('hit')
      boom()
    })
    after(TITLE, () => {
      setStep('titled')
      horn()
    })
    after(LIFT, () => {
      setStep('lifting')
      onPeel()
    })
    after(DONE, onDone)
  }

  const fired = step !== 'waiting'
  const burst = step === 'hit' || step === 'titled' || step === 'lifting'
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
      <div className="flex h-full flex-col items-center px-4 pt-safe-6 pb-safe-6">
        <m.div
          className="shrink-0"
          initial={false}
          animate={titled ? { scale: [1.9, 0.94, 1], opacity: 1 } : { scale: 1, opacity: 0.16 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Logo className="text-40" />
        </m.div>
        <div className="relative flex min-h-0 w-full max-w-md flex-1 items-center justify-center">
          <div className="relative w-full">
            <Radar className="live relative h-auto w-full" />
            <m.div
              className="absolute bottom-0 left-1/2 size-12 -translate-x-1/2"
              initial={false}
              animate={fired && !burst ? { y: ['0%', '-380%'], opacity: 1 } : { y: '0%', opacity: 0 }}
              transition={{ duration: HIT / 1000, ease: 'easeIn' }}
            >
              <Missile className="size-full" />
            </m.div>
            {burst && (
              <span className="absolute top-[30%] left-1/2 size-32 -translate-x-1/2 -translate-y-1/2 animate-[boom_900ms_ease-out_both]">
                <Explosion className="size-full" />
              </span>
            )}
          </div>
        </div>
        <p className={cn('mt-6 shrink-0 font-decree text-22 text-gold', step === 'waiting' ? 'animate-lamp' : 'invisible')}>اضغط للبدء</p>
      </div>
    </m.button>
  )
}
