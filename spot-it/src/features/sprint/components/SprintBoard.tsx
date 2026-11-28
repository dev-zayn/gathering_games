import { symbolsOf } from '@engine/games/spot-it/deck'
import { SPRINT_CARDS, heldOf, nextOf, type Sprint } from '@engine/games/spot-it/sprint'
import type { SpotCard } from '@shared/protocol'
import { SpotDisc } from '@/features/spot-it/components/SpotDisc'

interface Props {
  run: Sprint
  /** The countdown is over: the cards are up. */
  faceUp: boolean
  /** Up and not frozen: the symbols take taps. */
  live: boolean
  spot: (card: number, symbol: number) => void
  shakeOf: (card: number | null) => number
}

const face = (id: number | null, at: number): SpotCard | null => (id === null || id < 0 ? null : { id, symbols: [...symbolsOf(id)], at })

/**
 * ضد الساعة's table, as the tower's: the pile's card over the one in your
 * hand. The symbol they share, tapped on either, takes the pile's card into
 * your hand and turns up the next.
 */
export function SprintBoard({ run, faceUp, live, spot, shakeOf }: Props) {
  const next = face(nextOf(run), run.go)
  const held = face(heldOf(run), run.go)
  const tap = (card: SpotCard | null) =>
    live && card
      ? (symbol: number) => {
          spot(card.id, symbol)
        }
      : undefined

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex w-full max-w-64 flex-col items-center gap-1.5">
        <span className="font-display text-13 font-bold text-coin">{`الكوم · باقي ${String(SPRINT_CARDS - run.taken)}`}</span>
        {/* Each new card off the pile rises in: the eye sees it came. */}
        <div key={next?.id ?? 'none'} className="w-full animate-rise-in">
          <SpotDisc
            card={next}
            seed={run.seed}
            faceUp={faceUp}
            tone="coin"
            shake={shakeOf(next?.id ?? null)}
            onSpot={tap(next)}
            label="ورقة الكوم"
            empty="خلص الكوم"
          />
        </div>
      </div>
      <div className="flex w-full max-w-64 flex-col items-center gap-1.5">
        <SpotDisc
          card={held}
          seed={run.seed}
          faceUp={faceUp}
          tone="neon"
          shake={shakeOf(held?.id ?? null)}
          onSpot={tap(held)}
          label="ورقتك"
        />
        <span className="font-display text-13 font-bold text-neon">ورقتك</span>
      </div>
    </div>
  )
}
