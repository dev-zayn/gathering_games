import { endsOf, nextSpot, sameTile, turned, type Play } from '@shared/domino'
import type { DominoView } from '@shared/protocol'
import type { Shown } from '@shared/shown'
import { useSize } from '@/hooks/use-size'
import { pickStore, usePicked } from '../fx/pick-store'
import { useLanding } from '../fx/landing-store'
import { passed, seatName } from '../lib/seats'
import { cameraOf, spotsOf } from './camera'
import { BoardTile } from './BoardTile'
import { Ghost } from './Ghost'

/** Who opens the round, and with what: «you» when `name` is null. */
function openLine(shown: Shown, name: string | null): string {
  const tile = shown.lead ? ` بالحجر ${String(shown.lead[0])}|${String(shown.lead[1])}` : ''
  return name === null ? `افتح الجولة${tile}` : `يفتح ${name} الجولة${tile}`
}

interface Props {
  view: DominoView
  shown: Shown
  /** This phone may lay a tile now (the theatre has caught up, the turn is its own). */
  live: boolean
  onPlay: (p: Play) => void
}

/**
 * The table: the chain as it lies, the camera following it out as it grows (a tile once laid
 * never moves; the view pulls back instead). A tile lifted from the hand that fits both ends
 * shows a ghost on each: a tap lays it there.
 */
export function Board({ view, shown, live, onPlay }: Props) {
  const [ref, size] = useSize<HTMLDivElement>()
  const picked = usePicked()
  const landing = useLanding()
  const spots = spotsOf(shown.chain)
  const plays = live && picked ? view.can.play.filter((p) => sameTile(p.tile, picked)) : []
  const ends = endsOf(shown.chain)
  const ghosts = plays.length > 1 ? plays.map((p) => ({ play: p, spot: nextSpot(shown.chain, ends ? turned(p.tile, ends[p.end]) : p.tile, p.end) })) : []
  const cam = cameraOf([...spots.map((s) => s.spot), ...ghosts.map((g) => g.spot)], size.width, size.height)
  const leader = view.seats[shown.turn]
  return (
    <div ref={ref} dir="ltr" className="relative min-h-0 flex-1 overflow-hidden">
      {picked && (
        <button
          type="button"
          aria-label="أرجع الحجر"
          data-own-feedback
          className="absolute inset-0 cursor-default"
          onClick={() => {
            pickStore.set(null)
          }}
        />
      )}
      {spots.length === 0 && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2">
          <span className="h-11 w-22 animate-breathe rounded-court border-2 border-dashed border-gold/60" />
          {shown.phase === 'play' && leader && (
            <p dir="rtl" className="max-w-64 text-center font-deed text-14 leading-snug text-ink-soft">
              {openLine(shown, view.mine.includes(shown.turn) && !passed(view) ? null : seatName(leader))}
            </p>
          )}
        </div>
      )}
      <div
        className="pointer-events-none absolute top-0 left-0 origin-top-left transition-transform duration-500 ease-settle"
        style={{ transform: `translate(${String(cam.x)}px, ${String(cam.y)}px) scale(${String(cam.k)})` }}
      >
        {spots.map(({ key, spot, end }) => (
          <BoardTile key={key} spot={spot} open={live && end} landing={landing?.key === key ? landing : null} />
        ))}
        {ghosts.map((g) => (
          <Ghost
            key={`${g.play.end}-${String(g.spot.x)}-${String(g.spot.y)}`}
            spot={g.spot}
            label={`على طرف ${String(ends ? ends[g.play.end] : '')}`}
            onPick={() => {
              pickStore.set(null)
              onPlay(g.play)
            }}
          />
        ))}
      </div>
      <span className="sr-only">{`على الطاولة ${String(spots.length)} أحجار`}</span>
    </div>
  )
}
