import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { GateArch } from '@/features/babylon/art/props'
import { CardFan } from '@/features/babylon/door/CardFan'
import { Logo } from '@/features/babylon/door/Logo'
import { splashDown } from '@/lib/miniapp'
import { deal, gong, riffle, whoosh } from '@/lib/sound'
import { cn } from '@/lib/utils'

type Step = 'waiting' | 'dealing' | 'titled' | 'lifting'

/** ms after the tap. */
const DEALT = 520
const TITLE = 900
const LIFT = 1900
const DONE = 2550

/**
 * The attract screen, once the app's splash has loaded the game: the Ishtar Gate at
 * night, its doorway dark, the title only a ghost above it. A tap deals a hand up out
 * of the doorway, «جنجفة بابل» lands in glazed gold with the gate's bronze, and the
 * whole scene lifts off the front door waiting behind it.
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
    setStep('dealing')
    riffle()
    after(180, () => {
      deal()
    })
    after(300, () => {
      deal()
    })
    after(DEALT, () => {
      deal()
      whoosh()
    })
    after(TITLE, () => {
      setStep('titled')
      gong()
    })
    after(LIFT, () => {
      setStep('lifting')
      onPeel()
    })
    after(DONE, onDone)
  }

  const dealt = step !== 'waiting'
  const titled = step === 'titled' || step === 'lifting'

  return (
    <m.button
      type="button"
      aria-label="دوس حتى تبدي"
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
          animate={titled ? { scale: [1.9, 0.94, 1], opacity: 1 } : { scale: 1, opacity: 0.18 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <Logo className="text-64" />
        </m.div>
        <div className="flex min-h-0 w-full max-w-md flex-1 items-center justify-center">
          {/* The gate, and a hand dealt up out of its doorway. */}
          <div className="relative w-full">
            <span aria-hidden className="pointer-events-none absolute -inset-x-4 -inset-y-10" style={{ background: 'radial-gradient(50% 50% at 50% 60%, rgb(255 170 100 / 0.2), transparent 72%)' }} />
            <GateArch className="relative h-auto w-full" />
            <m.div
              className="absolute inset-x-0 bottom-[4%] flex justify-center"
              initial={false}
              animate={dealt ? { y: ['40%', '-12%', '0%'], opacity: 1, scale: [0.6, 1.08, 1] } : { y: '40%', opacity: 0, scale: 0.6 }}
              transition={{ duration: DEALT / 1000, ease: 'easeOut' }}
            >
              <CardFan className="w-[44%]" />
            </m.div>
          </div>
        </div>
        <p className={cn('mt-6 shrink-0 font-decree text-22 text-gold-lit', step === 'waiting' ? 'animate-lamp' : 'invisible')}>دوس حتى تبدي</p>
      </div>
    </m.button>
  )
}
