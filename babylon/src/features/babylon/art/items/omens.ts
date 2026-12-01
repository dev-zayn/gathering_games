// The omens' glyphs, drawn on the amulet's face (centre 50, 56, radius 26).
import { ellipse } from '../geom'
import { wedge } from '../cards/wedges'

/** Rise: two upward chevrons. */
export const RISE = 'M33 58L50 40L67 58L60.4 63.4L50 52.6L39.6 63.4ZM36.6 72L50 58L63.4 72L57.4 76.6L50 69L42.6 76.6Z'

/** Clay: a lump broken in two, a piece falling away, crumbs after it. */
export const LUMP = 'M33 60Q30 50 37 44Q43 38.4 51 39.6L48 47.6L53.4 52L47.6 60.4L50.6 67.6Q39 68.6 33 60Z'
export const CHUNK = 'M57 44.4Q64 43.6 67.6 50Q70.4 57 66 63Q61.6 68.6 55.6 67.4L52.4 61.4L57.6 53.6L53.4 49Z'
export const CRACKS = 'M38 54L43 56.4M60.6 51.6L63.6 56'
export const CRUMBS = 'M44 73L48.4 71.6L48 76.2ZM56.4 74L60.6 73.4L58.6 77.6ZM68 69.4L71.4 67.6L71.4 71.6Z'

/** Twin: two small cards, one over the other (each drawn upright about its own centre). */
export const MINI_CARD = 'M-10 -14H10Q12.4 -14 12.4 -11.6V11.6Q12.4 14 10 14H-10Q-12.4 14 -12.4 11.6V-11.6Q-12.4 -14 -10 -14Z'
export const MINI_FACE = 'M-8.6 -11.4H8.6V11.4H-8.6Z'
export const MINI_MARK = 'M0 -6.4L4.4 0L0 6.4L-4.4 0Z'

/** Lapis: a drop of blue glaze. */
export const DROP = 'M50 33Q60 47 63.6 56Q66.6 66 60.4 72.4Q50 80 39.6 72.4Q33.4 66 36.4 56Q40 47 50 33Z'
export const DROP_SHINE = 'M42.6 58Q42.4 52 47 46.4'

/** Cuneiform: a sign of four wedges. */
export const SIGN = [wedge(31, 46, 24, false, 4.6), wedge(31, 63, 17, false, 4.6), wedge(63, 40, 31, true, 4.6)].join('')

/** Gold: a nugget, its facets. */
export const NUGGET = 'M35 62L37.4 50L46 42.6L57.6 42L66.4 49.6L67.6 60.6L60 69.6L45.4 71Z'
export const NUGGET_LIT = 'M37.4 50L46 42.6L57.6 42L52 50.4L42.4 53.6Z'
export const NUGGET_SHADE = 'M67.6 60.6L60 69.6L45.4 71L52.4 63.6L62 60Z'

/** Treasure: silver rings, spilling. */
export const RINGS: readonly (readonly [number, number, number, number])[] = [
  [42, 48, 9.5, 9.5],
  [58.4, 51, 9.5, 9.5],
  [44, 66.6, 11, 4.6],
  [61, 69.6, 10, 4.2],
]
export const ringPath = ([cx, cy, rx, ry]: readonly [number, number, number, number]) => ellipse(cx, cy, rx, ry)
