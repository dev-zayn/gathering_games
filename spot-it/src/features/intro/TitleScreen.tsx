import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Finger } from '@/art/Finger'
import { FINGER_TIP } from '@/art/finger-tip'
import { Awning } from '@/components/souq/Awning'
import { ShopSign } from '@/features/door/ShopSign'
import { showPair } from '@/features/door/showcase-pairs'
import { SpotDisc } from '@/features/spot-it/components/SpotDisc'
import { haptic, splashDown } from '@/lib/miniapp'
import { cn } from '@/lib/utils'

type Step = 'waiting' | 'caught' | 'leaving'

/** The pair on the title: always the same two trays. */
const PAIR = showPair(7)

/**
 * The attract screen, once the app's splash has loaded the game: the market at
 * noon, the shop's sign swinging under the awning, two trays that share one
 * thing. A tap and the finger lands on it, «لگطتها!», and the screen lifts off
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
    haptic('medium')
    const after = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms))
    after(reduced ? 300 : 1200, () => {
      setStep('leaving')
      onLift()
    })
    after(reduced ? 500 : 1750, onDone)
  }

  const caught = step !== 'waiting'
  return (
    <button
      type="button"
      aria-label="دوس حتى تبدي"
      onClick={tap}
      className={cn(
        // A button does not stretch to its insets in Safari (iOS's web view): its size is said outright.
        'fixed inset-0 z-70 flex h-full w-full flex-col overflow-hidden px-4 jute-ground transition-[translate,opacity] duration-500 ease-in-cubic',
        step === 'leaving' && '-translate-y-full opacity-0',
      )}
    >
      <Awning />
      <ShopSign live className="-mt-1" />
      <div className="flex flex-1 flex-col items-center justify-center gap-6 pb-safe-8">
        <div dir="ltr" className="grid w-full max-w-96 grid-cols-2 gap-4">
          {[PAIR.a, PAIR.b].map((c, i) => {
            const at = i === 0 ? PAIR.onA : PAIR.onB
            return (
              <span key={c.id} className="relative animate-deal" style={{ animationDelay: `${String(200 + i * 140)}ms` }}>
                <SpotDisc card={c} seed={PAIR.seed} faceUp tone={i === 0 ? 'pile' : 'mine'} label="" />
                {caught && (
                  <span
                    aria-hidden
                    className="absolute size-[30%] -translate-1/2 animate-flare rounded-full border-4 border-pistachio"
                    style={{ left: `${String(at.x)}%`, top: `${String(at.y)}%` }}
                  />
                )}
                {caught && i === 1 && (
                  <Finger
                    className="pointer-events-none absolute size-[46%] animate-pop"
                    style={{ left: `${String(at.x - FINGER_TIP.x)}%`, top: `${String(at.y - FINGER_TIP.y)}%` }}
                  />
                )}
              </span>
            )
          })}
        </div>
        <p
          className={cn(
            'rounded-full border-[2.5px] border-ink px-5 pt-2 pb-1 font-sign text-24 leading-none shadow-sticker-sm',
            caught ? 'animate-slap bg-pistachio text-ink' : 'animate-breathe bg-cream text-ink',
          )}
        >
          {caught ? 'لگطتها!' : 'دوس حتى تبدي'}
        </p>
      </div>
    </button>
  )
}
