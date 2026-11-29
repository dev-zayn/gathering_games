import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { ContestantTile } from '@/features/most-likely/cards/ContestantTile'
import { QuestionCard } from '@/features/most-likely/cards/QuestionCard'
import { RISE } from './door-motion'
import { SHOW_CARDS, SHOW_SEATS } from './showcase-script'

const STEP_MS = 1500
const NAMES = ['حسوني', 'زوزو', 'أبو علي'] as const

/**
 * The show in one picture: a question card, three contestants at their
 * podiums, the votes counted under them, the crown dropping on the most (on
 * each of them in a tie), then the next card. A tap moves it on.
 */
export function Showcase({ open }: { open: boolean }) {
  const still = useReducedMotion()
  const [step, setStep] = useState(2)
  const next = () => {
    setStep((s) => s + 1)
  }
  useEffect(() => {
    if (!open || still) return
    const t = window.setInterval(() => {
      setStep((s) => s + 1)
    }, STEP_MS)
    return () => {
      window.clearInterval(t)
    }
  }, [open, still])

  const card = SHOW_CARDS[Math.floor(step / 3) % SHOW_CARDS.length] ?? SHOW_CARDS[0]
  const moment = step % 3
  if (!card) return null
  const top = Math.max(...card.votes)

  return (
    <m.button
      type="button"
      variants={RISE}
      onClick={next}
      aria-label="شلون تنلعب: دوس للخطوة الجاية"
      className="relative mx-auto flex w-full max-w-xs flex-col items-center gap-5 rounded-section pt-6 outline-none focus-visible:ring-3 focus-visible:ring-gold short:gap-3 short:pt-3"
    >
      <QuestionCard prompt={card.prompt} card={Math.floor(step / 3) % SHOW_CARDS.length + 1} limit={SHOW_CARDS.length} size="sm" />
      <span className="flex w-full items-end justify-center gap-4">
        {SHOW_SEATS.map((seat, i) => {
          const votes = card.votes[i] ?? 0
          const crowned = moment === 2 && votes === top
          return (
            <span key={seat} className="relative w-24 short:w-16">
              <ContestantTile seat={seat} name={NAMES[i] ?? ''} crowned={crowned ? 'new' : false} size="sm" />
              {moment > 0 && (
                <span key={`${card.prompt}-${String(i)}`} className="absolute -start-1 top-1/3 grid size-7 animate-badge-pop place-items-center rounded-full border-2 border-ink bg-gold font-display text-15 leading-none text-ink">
                  {String(votes)}
                </span>
              )}
            </span>
          )
        })}
      </span>
    </m.button>
  )
}
