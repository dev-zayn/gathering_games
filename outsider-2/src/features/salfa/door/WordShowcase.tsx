import { useEffect, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { flip } from '@/lib/sound'
import { Rug, TeaTray } from '../art'
import { DOOR_ROUNDS, DOOR_SEATS } from '../data/door-rounds'
import { RISE } from './door-motion'
import { DoorSeat } from './DoorSeat'

const NEXT_MS = 3400

/**
 * The game in one picture: four round the rug, the hand's category on a sign by the tray,
 * three cards with the word and one with «؟», the mask on that face. Every few seconds a
 * new hand: the cards turn, the sign changes, the mask flies to someone else. A tap deals
 * the next. The outsider's face is the door's one `live` picture besides the logo.
 */
export function WordShowcase({ open }: { open: boolean }) {
  const still = useReducedMotion()
  const [turn, setTurn] = useState(0)

  useEffect(() => {
    if (still || !open) return
    const t = window.setTimeout(() => {
      setTurn((n) => n + 1)
    }, NEXT_MS)
    return () => {
      window.clearTimeout(t)
    }
  }, [still, open, turn])

  const round = DOOR_ROUNDS[turn % DOOR_ROUNDS.length] ?? DOOR_ROUNDS[0]
  if (!round) return null
  const seat = (i: number) => {
    const look = DOOR_SEATS[i] ?? 0
    return <DoorSeat key={look} look={look} index={i} turn={turn} word={round.word} outsider={round.out === i} />
  }

  return (
    <m.div variants={RISE} className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2 pt-3 short:gap-1 short:pt-2">
      <button
        type="button"
        data-own-feedback
        aria-label={`${round.category}: الكل يعرف إنها ${round.word} إلا واحد. دوس للي بعدها`}
        onClick={() => {
          setTurn((n) => n + 1)
          flip()
        }}
        className="grid w-full max-w-84 touch-manipulation grid-cols-3 items-center gap-y-2 rounded-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        dir="ltr"
      >
        {seat(0)}
        <span className="relative row-span-2 flex items-center justify-center">
          <Rug className="w-full max-w-28 short:max-w-22" />
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            <TeaTray className="w-16 short:w-12" />
            <span
              key={turn}
              dir="rtl"
              className="max-w-full animate-slap truncate rounded-control border-[2.5px] border-ink bg-paper px-2 py-0.5 font-display text-14 leading-tight text-carpet shadow-sticker-sm -rotate-3 short:text-12"
            >
              {round.category}
            </span>
          </span>
        </span>
        {seat(1)}
        {seat(2)}
        {seat(3)}
      </button>
      <p className="text-center text-12 leading-snug text-ink-soft">
        {'الكل يعرف إنها '}
        <span className="font-display text-mint-deep">{round.word}</span>
        {'… إلا واحد يعرف بس إنها '}
        <span className="font-display text-carpet">{round.category}</span>
      </p>
    </m.div>
  )
}
