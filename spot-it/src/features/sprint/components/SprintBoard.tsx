import { symbolsOf } from '@engine/games/spot-it/deck'
import { SPRINT_CARDS, heldOf, nextOf, type Sprint } from '@engine/games/spot-it/sprint'
import type { SpotCard } from '@shared/protocol'
import { Tag } from '@/components/souq/Tag'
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
 * ضد الساعة's stall, as the tower's: the pile's tray over the one in your
 * hand. The thing they share, tapped on either, takes the pile's tray into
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
    <div className="flex flex-col items-center gap-2">
      <Tag className="text-15">
        الكوم، باقي
        <span dir="ltr" className="text-sumac">
          {String(SPRINT_CARDS - run.taken)}
        </span>
      </Tag>
      {/* Each new tray off the pile is dealt in: the eye sees it came. */}
      <div key={next?.id ?? 'none'} className="w-full max-w-60 animate-deal short:max-w-46">
        <SpotDisc
          card={next}
          seed={run.seed}
          faceUp={faceUp}
          shake={shakeOf(next?.id ?? null)}
          onSpot={tap(next)}
          label="صينية الكوم"
          empty="خلص الكوم"
        />
      </div>
      <div className="w-full max-w-60 short:max-w-46">
        <SpotDisc
          card={held}
          seed={run.seed}
          faceUp={faceUp}
          tone="mine"
          shake={shakeOf(held?.id ?? null)}
          onSpot={tap(held)}
          label="صينيتك"
        />
      </div>
      <Tag tone="turmeric" className="text-15">صينيتك</Tag>
    </div>
  )
}
