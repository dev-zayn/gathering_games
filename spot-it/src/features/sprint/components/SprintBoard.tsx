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
    <div className="flex flex-col items-center gap-3">
      {/* Each new tray off the pile is dealt in: the eye sees it came. */}
      <div key={next?.id ?? 'none'} className="tray-run relative animate-deal">
        <SpotDisc
          card={next}
          seed={run.seed}
          faceUp={faceUp}
          shake={shakeOf(next?.id ?? null)}
          onSpot={tap(next)}
          label="صينية الكوم"
          empty="خلص الكوم"
        />
        <Tag className="absolute top-0 start-0 text-15">
          باقي
          <span dir="ltr" className="text-sumac">
            {String(SPRINT_CARDS - run.taken)}
          </span>
        </Tag>
      </div>
      <div className="tray-run relative">
        <SpotDisc card={held} seed={run.seed} faceUp={faceUp} tone="mine" shake={shakeOf(held?.id ?? null)} onSpot={tap(held)} label="صينيتك" />
        <Tag tone="turmeric" className="absolute bottom-0 start-0 text-15">
          صينيتك
        </Tag>
      </div>
    </div>
  )
}
