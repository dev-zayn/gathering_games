import { str } from '../../ink'
import type { FaceLook } from '../looks'
import type { Mood } from '../moods'

/** Each brow's height at its outer end, its middle and its inner end; the left brow
 *  runs x 35.5 → 45, the right one mirrors it. */
type Brow = readonly [outer: number, middle: number, inner: number]

const BROWS: Record<Mood, readonly [left: Brow, right: Brow]> = {
  calm: [
    [38, 35, 37],
    [38, 35, 37],
  ],
  talk: [
    [37, 33.6, 35.8],
    [37, 33.6, 35.8],
  ],
  think: [
    [38.8, 38, 38.6],
    [34, 30.6, 35],
  ],
  shock: [
    [34.2, 29.4, 32.4],
    [34.2, 29.4, 32.4],
  ],
  smug: [
    [35.4, 30.8, 33.8],
    [38.6, 37.6, 39],
  ],
  sweat: [
    [37.4, 36.4, 32.8],
    [37.4, 36.4, 32.8],
  ],
  happy: [
    [36.6, 32.8, 35.4],
    [36.6, 32.8, 35.4],
  ],
  sad: [
    [40.4, 36.8, 35.6],
    [40.4, 36.8, 35.6],
  ],
}

const path = ([l, r]: readonly [Brow, Brow]) =>
  str`M35.5 ${l[0]}Q40 ${l[1]} 45 ${l[2]}M64.5 ${r[0]}Q60 ${r[1]} 55 ${r[2]}`

/** Both brows, in the look's hair colour over an ink edge. */
export function Brows({ look, mood }: { look: FaceLook; mood: Mood }) {
  const d = path(BROWS[mood])
  return (
    <>
      <path d={d} fill="none" strokeWidth={look.brow + 2.2} />
      <path d={d} fill="none" stroke={look.hair} strokeWidth={look.brow} />
    </>
  )
}
