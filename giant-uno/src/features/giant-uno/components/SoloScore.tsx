import { Trophy } from 'lucide-react'
import { signed } from '@shared/data/deck'
import { PixelTag } from '@/components/game/PixelTag'
import { useHandScore } from '@/lib/solo/solo-score'
import { FriendsBoard } from './FriendsBoard'

/** A hand won against the computer: its points, the best so far, and the friends' board once the app sends it. */
export function SoloScore({ hand }: { hand: number }) {
  const score = useHandScore()
  if (score?.hand !== hand) return null
  return (
    <section aria-label="نقاطك" className="flex animate-rise-in flex-col gap-2 rounded-card border-2 border-coin bg-card p-4 shadow-pixel">
      <div className="flex items-center justify-between gap-2">
        <PixelTag className="text-coin">SCORE</PixelTag>
        {score.newBest && (
          <span className="flex animate-badge-pop items-center gap-1 rounded-control bg-coin-soft px-2 py-0.5 font-display text-12 font-extrabold text-coin">
            <Trophy aria-hidden className="size-3.5" />
            رقم قياسي جديد!
          </span>
        )}
      </div>
      <p className="font-display text-24 font-extrabold text-coin glow-text">{`${signed(score.points)} نقطة`}</p>
      <p className="text-14 text-ink-soft">{`أعلى نقاطك: ${String(score.best)}`}</p>
      {score.board && <FriendsBoard rows={score.board} />}
    </section>
  )
}
