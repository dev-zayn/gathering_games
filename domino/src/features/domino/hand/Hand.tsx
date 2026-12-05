import { AnimatePresence, m } from 'framer-motion'
import { sameTile, type Play, type Tile as TileT } from '@shared/domino'
import { useSize } from '@/hooks/use-size'
import { cn } from '@/lib/utils'
import { Tile } from '../art'
import { pickStore, usePicked } from '../fx/pick-store'

interface Props {
  tiles: readonly TileT[]
  /** The plays this hand may make now; empty when it may not. */
  plays: readonly Play[]
  /** The hand's turn, theatre caught up: the tiles that do not fit dim. */
  live: boolean
  onPlay: (p: Play) => void
}

/** Largest and smallest tile width in the hand, px; tiles stand, twice as tall. */
const MAX_W = 46
const MIN_W = 30
const GAP = 6

/** The hand, standing in a row (the highest number on top), highest tiles first. */
const sorted = (tiles: readonly TileT[]): TileT[] =>
  tiles.map((t): TileT => [Math.max(t[0], t[1]), Math.min(t[0], t[1])]).sort((p, q) => q[0] - p[0] || q[1] - p[1])

/**
 * This phone's tiles, stood up under the thumb. A tile that fits lifts; a tap lays it, or,
 * when it fits both ends, lifts it higher and puts a ghost on each end of the table.
 */
export function Hand({ tiles, plays, live, onPlay }: Props) {
  const [ref, size] = useSize<HTMLDivElement>()
  const picked = usePicked()
  const hand = sorted(tiles)
  const perRow = Math.max(1, Math.floor((size.width + GAP) / (MIN_W + GAP)))
  const rows = Math.ceil(hand.length / perRow) || 1
  const inRow = Math.ceil(hand.length / rows) || 1
  const w = Math.max(MIN_W, Math.min(MAX_W, Math.floor((size.width - GAP * (inRow - 1)) / inRow)))
  return (
    <div ref={ref} dir="ltr" className="flex min-h-24 flex-wrap content-end items-end justify-center gap-x-1.5 gap-y-2 pt-3">
      <AnimatePresence initial={false}>
        {hand.map((t) => {
          const mine = plays.filter((p) => sameTile(p.tile, t))
          const fits = mine.length > 0
          const up = picked !== null && sameTile(picked, t)
          return (
            <m.button
              key={`${String(t[0])}${String(t[1])}`}
              type="button"
              layout
              disabled={!fits}
              aria-label={`${String(t[0])} و${String(t[1])}${fits ? '' : '، لا يركب'}`}
              aria-pressed={up}
              initial={{ y: -40, opacity: 0, scale: 0.8 }}
              animate={{ y: up ? -16 : fits ? -7 : 0, opacity: live && !fits ? 0.5 : 1, scale: 1 }}
              exit={{ y: -60, opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 520, damping: 30 }}
              style={{ width: w, height: w * 2 }}
              className={cn('relative shrink-0 rounded-[9px] disabled:cursor-default', fits && 'cursor-pointer')}
              onClick={() => {
                const [only, other] = mine
                if (!only) return
                if (!other) {
                  pickStore.set(null)
                  onPlay(only)
                  return
                }
                pickStore.set(up ? null : t)
              }}
            >
              {fits && <span className={cn('absolute -inset-1 rounded-[11px]', up ? 'shadow-[0_0_0_3px_#ffe08f,0_0_18px_4px_rgb(245_185_66/0.6)]' : 'shadow-[0_0_0_2px_rgb(245_185_66/0.85)]')} />}
              <Tile a={t[0]} b={t[1]} vertical className="relative size-full" />
            </m.button>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
