import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Logo, Mask, QMark, Rug } from '@/features/salfa/art'
import { Face } from '@/features/salfa/art/faces/Face'
import { splashDown } from '@/lib/miniapp'
import { pop, sting } from '@/lib/sound'
import { cn } from '@/lib/utils'

type Step = 'waiting' | 'caught' | 'leaving'

/** Six round the rug; the one at `OUT` is outside the talk. */
const RING = [1, 4, 8, 2, 11, 6] as const
const OUT = 3

/**
 * The attract screen, once the app's splash has loaded the game: a rug from
 * above, six faces round it chattering, the name in its bubble. A tap and the
 * room turns on one of them: the mask goes on, «?», and the screen lifts off
 * the front door waiting behind it.
 */
export function TitleScreen({ onLift, onDone }: { onLift: () => void; onDone: () => void }) {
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
    setStep('caught')
    sting()
    const after = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms))
    after(reduced ? 300 : 1300, () => {
      setStep('leaving')
      onLift()
    })
    after(reduced ? 500 : 1850, onDone)
  }

  const caught = step !== 'waiting'
  return (
    <button
      type="button"
      aria-label="دوس حتى تبدي"
      onPointerDown={() => {
        pop()
      }}
      onClick={tap}
      className={cn('fixed inset-0 z-70 block overflow-hidden floor-ground transition-[translate,opacity] duration-500 ease-in-cubic', step === 'leaving' && '-translate-y-full opacity-0')}
    >
      <div className={cn('absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 pt-safe-6 pb-safe-6', caught && !reduced && 'animate-quake')}>
        <Logo className="live w-64 max-w-full" />
        <div dir="ltr" className="relative aspect-square w-72 max-w-full">
          <Rug className="absolute top-1/2 left-1/2 w-[58%] -translate-1/2" />
          {RING.map((look, i) => {
            const a = Math.PI / 2 + (i * 2 * Math.PI) / RING.length
            const out = i === OUT
            return (
              <span
                key={look}
                className="absolute size-[26%] -translate-1/2 animate-rise-in"
                style={{ left: `${String(50 + 40 * Math.cos(a))}%`, top: `${String(50 + 40 * Math.sin(a))}%`, animationDelay: `${String(120 + i * 90)}ms` }}
              >
                <span className={cn('absolute inset-0 overflow-hidden rounded-full border-[2.5px] border-ink bg-paper shadow-sticker', caught && out && 'border-4 border-pome')}>
                  <Face look={look} mood={caught ? (out ? 'sweat' : 'shock') : i % 2 === 0 ? 'talk' : 'smug'} className={cn('size-full', !caught && i === 0 && 'live')} />
                </span>
                {caught && out && (
                  <>
                    <Mask className="absolute start-[22%] top-[31%] w-[56%] animate-slap" />
                    <QMark className="absolute -end-3 -top-4 size-1/2 animate-slap" style={{ animationDelay: '160ms' }} />
                  </>
                )}
              </span>
            )
          })}
        </div>
        <p className={cn('rounded-full border-[2.5px] border-ink px-4 py-1.5 font-display text-17 shadow-sticker-sm', caught ? 'animate-slap bg-pome text-paper' : 'animate-breathe bg-paper text-ink')}>
          {caught ? 'واحد منكم برا السالفة!' : 'دوس حتى تبدي'}
        </p>
      </div>
    </button>
  )
}
