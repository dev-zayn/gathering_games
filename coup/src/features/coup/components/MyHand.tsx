import { useState, type ReactNode } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import type { CoupCard, CoupSeat } from '@shared/protocol'
import { Toggle } from '@/components/ui/toggle'
import { cn } from '@/lib/utils'
import { useVeiled, veilStore } from '../veil-store'
import { CardBack } from './CardBack'
import { CoinCount } from './CoinCount'
import { CourtCard } from './CourtCard'
import { FlipCard } from './FlipCard'

interface Props {
  seat: CoupSeat
  hand: CoupCard[]
}

/**
 * This phone's influence: its two cards (a new one turns over as it
 * arrives), the ones lost lying face up, and its purse. With the veil on,
 * the cards lie face down until pressed and held, for a table where the
 * others can see the screen.
 */
export function MyHand({ seat, hand }: Props) {
  const veiled = useVeiled()
  const [peek, setPeek] = useState(false)
  const up = !veiled || peek
  const cards: ReactNode = (
    <>
      {hand.map((c) => (
        <FlipCard key={c.id} up={up} from={false} delay={0.15} face={<CourtCard role={c.role} />} back={<CardBack />} />
      ))}
      {seat.lost.map((role, i) => (
        <CourtCard key={`lost-${String(i)}-${role}`} role={role} dead className="scale-90 opacity-70" />
      ))}
    </>
  )
  return (
    <section
      data-fx={`seat:${seat.id}`}
      aria-label="ورقك"
      className={cn('relative flex flex-col gap-2.5 rounded-card border bg-velvet px-3 pt-2.5 pb-3 shadow-slab', seat.out ? 'border-crimson/40' : 'border-gold/30')}
    >
      <div className="flex items-center gap-2">
        <h2 className="flex-1 font-decree text-16 font-bold text-ink">نفوذك</h2>
        <CoinCount data-fx={`purse:${seat.id}`} coins={seat.coins} size="lg" />
        <Toggle
          pressed={veiled}
          onPressedChange={(v) => {
            veilStore.set(v)
          }}
          aria-label={veiled ? 'اظهر ورقي' : 'اخفي ورقي'}
          className="size-11 text-ink-soft"
        >
          {veiled ? <EyeOff /> : <Eye />}
        </Toggle>
      </div>
      {veiled ? (
        <button
          type="button"
          aria-label="اضغط وخلّي إصبعك حتى تشوف ورقك"
          className="flex justify-center gap-3 rounded-control outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          onPointerDown={() => {
            setPeek(true)
          }}
          onPointerUp={() => {
            setPeek(false)
          }}
          onPointerLeave={() => {
            setPeek(false)
          }}
          onPointerCancel={() => {
            setPeek(false)
          }}
        >
          {cards}
        </button>
      ) : (
        <div className="flex justify-center gap-3">{cards}</div>
      )}
      {veiled && !peek && <p className="text-center text-11 text-ink-faint">اضغط وخلّي إصبعك حتى تشوف ورقك</p>}
      {seat.out && (
        <span aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="animate-stamp-stay -rotate-12 rounded-control border-4 border-crimson-lit bg-palace/40 px-4 py-1 font-decree text-40 font-bold text-crimson-lit">منفي</span>
        </span>
      )}
    </section>
  )
}
