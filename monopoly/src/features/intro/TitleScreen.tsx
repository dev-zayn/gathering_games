import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { RubberStamp } from '@/features/monopoly/art/props'
import { splashDown } from '@/lib/miniapp'
import { clink, stamp } from '@/lib/sound'
import { cn } from '@/lib/utils'
import { CoinShower } from './CoinShower'
import { NightBackdrop } from './NightBackdrop'
import { TitlePaper } from './TitlePaper'

type Step = 'waiting' | 'falling' | 'printed' | 'peeling'

/** When the stamp's face meets the paper, ms after the tap. */
const IMPACT = 240
const PEEL = 1650
const DONE = 2350

/**
 * The attract screen, once the app's splash has loaded the game: Baghdad at night
 * and a blank deed with the logo only ghosted on it. A tap brings the rubber
 * stamp down: the logo prints where it hits, ink flies, the screen jolts, coins
 * rain, and the paper peels off the front door waiting behind it.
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
    setStep('falling')
    const after = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms))
    after(reduced ? 0 : IMPACT, () => {
      setStep('printed')
      stamp()
    })
    after(reduced ? 700 : PEEL, () => {
      setStep('peeling')
      onPeel()
    })
    after(reduced ? 1000 : DONE, onDone)
    if (!reduced) for (const ms of [IMPACT + 120, IMPACT + 340, IMPACT + 620, IMPACT + 900]) after(ms, () => { clink() })
  }

  const printed = step === 'printed' || step === 'peeling'
  const peeling = step === 'peeling'

  return (
    <button
      type="button"
      aria-label="دوس حتى تختم"
      onClick={tap}
      className={cn('fixed inset-0 z-70 block overflow-hidden', peeling && 'pointer-events-none')}
    >
      <NightBackdrop gone={peeling} />
      {/* The screen jolts when the stamp lands. */}
      <div className={cn('absolute inset-0 grid place-items-center px-6', printed && !reduced && 'animate-quake')}>
        <TitlePaper printed={printed} peeling={peeling} reduced={Boolean(reduced)} />
        {!reduced && step !== 'waiting' && (
          <m.div
            aria-hidden
            className="pointer-events-none absolute start-1/2 top-1/2 -ms-32 -mt-60 size-64"
            initial={{ y: '-110vh', rotate: -6 }}
            animate={{ y: ['-110vh', '0vh', '0vh', '-110vh'] }}
            transition={{ duration: 1.1, times: [0, IMPACT / 1100, 0.42, 1], ease: ['easeIn', 'linear', 'easeIn'] }}
          >
            <RubberStamp className="size-full" />
          </m.div>
        )}
      </div>
      {printed && !reduced && <CoinShower />}
    </button>
  )
}
