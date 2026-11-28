import { Trophy } from 'lucide-react'
import { signed } from '@shared/data/deck'
import { useHandScore } from '@/lib/solo/solo-score'
import { FriendsBoard } from './FriendsBoard'

/** A hand won against the computer: its points, the best so far, and the friends' board once the app sends it. */
export function SoloScore({ hand }: { hand: number }) {
  const score = useHandScore()
  if (score?.hand !== hand) return null
  return (
    <section aria-label="نقاطك" className="flex animate-rise-in flex-col gap-2 rounded-card border-2 border-ink bg-gold-soft p-4 text-ink shadow-hard-lg">
      <div className="flex items-center justify-between gap-2">
        <p className="font-display text-28 leading-none">{`${signed(score.points)} نقطة`}</p>
        {score.newBest && (
          <span className="flex animate-badge-pop items-center gap-1 rounded-full border-2 border-ink bg-gold px-2.5 pt-0.5 font-display text-15 leading-snug">
            <Trophy aria-hidden className="size-4" />
            رقم جديد!
          </span>
        )}
      </div>
      <p className="text-14 text-ink-soft">{`أعلى نقاطك: ${String(score.best)}`}</p>
      {score.board && <FriendsBoard rows={score.board} />}
    </section>
  )
}
