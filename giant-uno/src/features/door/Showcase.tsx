import { useEffect, useState } from 'react'
import { LayoutGroup, m, useReducedMotion } from 'framer-motion'
import { cardOf } from '@shared/data/deck'
import { CardFace } from '@/features/giant-uno/cards/CardFace'
import { RISE } from './door-motion'
import { SHOW_HAND, SHOW_STEPS } from './showcase-script'

const STEP_MS = 1900

/**
 * The game in one picture: a hand and the pile, a card flying from one to the
 * other every couple of seconds with why it fits, «وحدة!» on the last but
 * one, out on a wild, then dealt again. A tap moves it on.
 */
export function Showcase({ open }: { open: boolean }) {
  const still = useReducedMotion()
  const [step, setStep] = useState(0)
  const next = () => {
    setStep((s) => (s + 1) % (SHOW_STEPS.length + 1))
  }
  useEffect(() => {
    if (!open || still) return
    const t = window.setInterval(() => {
      setStep((s) => (s + 1) % (SHOW_STEPS.length + 1))
    }, STEP_MS)
    return () => {
      window.clearInterval(t)
    }
  }, [open, still])

  // Step k has played the first k cards after the opening one; the last step clears the table for the next deal.
  const dealt = step === SHOW_STEPS.length ? 0 : step
  const pile = SHOW_STEPS.slice(0, dealt + 1).map((s) => s.card)
  const hand = SHOW_HAND.slice(dealt)
  const says = SHOW_STEPS[dealt]?.says ?? ''

  return (
    <m.button
      type="button"
      variants={RISE}
      onClick={next}
      aria-label="شلون تنلعب: دوس للخطوة الجاية"
      className="relative mx-auto flex w-full flex-col items-center gap-4 rounded-section pt-8 outline-none focus-visible:ring-3 focus-visible:ring-gold short:gap-3 short:pt-2"
    >
      <LayoutGroup id="showcase">
        <div className="flex items-end justify-center gap-6" dir="ltr">
          <div className="relative aspect-2/3 w-30 short:w-20">
            {pile.map((id, i) => (
              <m.div key={id} layoutId={`show-${String(id)}`} className="absolute inset-0" style={{ rotate: `${String((i % 2 === 0 ? -1 : 1) * (4 + i * 2))}deg` }}>
                <CardFace card={cardOf(id)} label={false} className="w-full shadow-card" />
              </m.div>
            ))}
          </div>
          <div className="flex h-40 items-end short:h-26">
            {hand.map((id, i) => (
              <m.div key={id} layoutId={`show-${String(id)}`} className="-ms-9 w-23 first:ms-0 short:-ms-7 short:w-15" style={{ rotate: `${String((i - (hand.length - 1) / 2) * 7)}deg` }}>
                <CardFace card={cardOf(id)} label={false} className="w-full shadow-card" />
              </m.div>
            ))}
          </div>
        </div>
      </LayoutGroup>
      <span key={says} className="min-h-8 animate-pop rounded-full border-2 border-ink bg-ink/70 px-3 pt-0.5 font-display text-17 leading-snug text-chalk">
        {says}
      </span>
    </m.button>
  )
}
