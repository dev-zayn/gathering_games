import { useEffect } from 'react'
import { ArrowLeft, Trophy } from 'lucide-react'
import type { MostLikelyView, RoomView } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'
import { Confetti } from '../art/Confetti'
import { ContestantTile } from '../cards/ContestantTile'
import { QuestionCard } from '../cards/QuestionCard'
import { myName, seatByName } from '../lib/seats'
import { HostNext } from './HostNext'
import { VoteBars } from './VoteBars'

interface Props {
  view: MostLikelyView
  room: RoomView
  isHost: boolean
  onNext: () => void
}

/**
 * The crowning: the spotlight on whoever the room picked (everyone tied for
 * the top, in a tie), the crown dropping onto their head and confetti over
 * the stage, how the votes fell under them, then the host turns the next card
 * (or, after the round's last, calls the champion's crowning).
 */
export function RevealScreen({ view, room, isHost, onNext }: Props) {
  const reveal = view.reveal
  const mine = reveal?.crowned.includes(myName(room)) ?? false
  useEffect(() => {
    haptic(mine ? 'long' : 'medium')
  }, [mine])
  if (!reveal) return null
  const last = view.limit > 0 && view.card >= view.limit
  const many = reveal.crowned.length > 2

  return (
    <section className="relative z-10 flex flex-1 flex-col gap-3 px-4 pt-4 short:gap-2 short:pt-3">
      <Confetti />
      <QuestionCard prompt={view.prompt} card={view.card} limit={view.limit} size="sm" />
      <div className="flex flex-col items-center gap-1 pt-6 short:pt-5">
        <ul className={cn('flex flex-wrap items-end justify-center', many ? 'gap-2' : 'gap-5')}>
          {reveal.crowned.map((name) => (
            <li key={name} className={many ? 'w-20' : 'w-32 short:w-28'}>
              <ContestantTile seat={seatByName(room, name)} name={name} crowned="new" />
            </li>
          ))}
        </ul>
        <p className="animate-celebrate pt-1 text-center font-display text-24 leading-snug text-gold lift animation-delay-500">
          {mine ? 'التاج إلك! 👑' : reveal.crowned.length > 1 ? 'تعادل! التاج للكل' : `التاج لـ ${reveal.crowned[0] ?? ''}!`}
        </p>
      </div>
      <VoteBars room={room} counts={reveal.counts} crowned={reveal.crowned} />
      <HostNext isHost={isHost} onNext={onNext}>
        {last ? <Trophy /> : <ArrowLeft />}
        {last ? 'للتتويج' : 'البطاقة الجاية'}
      </HostNext>
    </section>
  )
}
