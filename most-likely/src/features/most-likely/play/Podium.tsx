import type { RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { ContestantTile } from '../cards/ContestantTile'
import { seatByName } from '../lib/seats'

interface Props {
  room: RoomView
  /** Everyone's crowns, the most first. */
  crowns: readonly { name: string; score: number }[]
}

/** The steps, second · first · third, as on every podium: their heights in spacing steps. */
const STEPS = [
  { place: 2, step: 'h-14', tone: 'bg-cream-deep' },
  { place: 1, step: 'h-20', tone: 'bg-gold' },
  { place: 3, step: 'h-10', tone: 'bg-light-sun' },
] as const

/**
 * The champion's crowning: the top three crown counts on the podium's steps,
 * everyone on a count sharing its step (two faces and «+N» for more), the
 * first wearing the crown.
 */
export function Podium({ room, crowns }: Props) {
  const scores = [...new Set(crowns.map((c) => c.score))].filter((n) => n > 0).slice(0, 3)
  return (
    <div className="flex items-end justify-center gap-2 pt-6" dir="ltr">
      {STEPS.map(({ place, step, tone }) => {
        const score = scores[place - 1]
        if (score === undefined) return <span key={place} className="w-1/4" />
        const who = crowns.filter((c) => c.score === score)
        return (
          <div key={place} className={cn('flex flex-col items-center', place === 1 ? 'w-1/3' : 'w-1/4')}>
            <ul className="relative flex w-full justify-center -space-x-2">
              {who.slice(0, 2).map((c) => (
                <li key={c.name} className="min-w-0 flex-1 animate-pop" style={{ animationDelay: `${String(300 + place * 250)}ms` }}>
                  <ContestantTile seat={seatByName(room, c.name)} name={c.name} crowned={place === 1 ? 'new' : false} size={who.length > 1 ? 'sm' : 'md'} />
                </li>
              ))}
              {who.length > 2 && (
                <li className="absolute -end-1 top-0 rounded-full border-2 border-ink bg-paper px-1.5 pt-0.5 font-display text-13 leading-snug text-ink">{`+${String(who.length - 2)}`}</li>
              )}
            </ul>
            <div className={cn('mt-1 flex w-full flex-col items-center justify-start rounded-t-control border-2 border-b-0 border-ink pt-1 text-ink', step, tone)}>
              <span className="font-display text-24 leading-none">{String(place)}</span>
              <span className="font-display text-13 leading-tight">{`${String(score)} 👑`}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
