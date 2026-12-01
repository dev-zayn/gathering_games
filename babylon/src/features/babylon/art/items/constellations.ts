// The star tablets' skies, in the tablet's sky panel (x 25–75, y 17–75): each star
// [x, y, r] (r ≥ 5 draws an eight-pointed star, smaller a dot), and the lines between
// stars (indices). Named for the stars of each hand's shape (RULES.md).
import { polar } from '../geom'
import type { HandType } from '@shared/run/types'

export interface Sky {
  stars: readonly (readonly [number, number, number])[]
  lines: readonly (readonly [number, number])[]
}

/** The crown's arc: seven stars on a bowl, the middle one brighter. */
const CROWN = Array.from({ length: 7 }, (_, i) => {
  const [x, y] = polar(50, 34, 21, 120 + i * 20)
  return [x, y, i === 3 ? 4.6 : 3.2] as const
})

/** The Milky Way: a river of small dots winding across the panel. */
const RIVER = Array.from({ length: 22 }, (_, i) => {
  const t = i / 21
  const x = 28 + t * 44
  const y = 70 - t * 50 + Math.sin(t * Math.PI * 2) * 6 + (i % 3 === 0 ? 4 : i % 3 === 1 ? -4 : 0)
  return [x, y, i % 4 === 0 ? 2.8 : i % 2 === 0 ? 2.1 : 1.6] as const
})

export const SKIES: Record<HandType, Sky> = {
  // سهيل: one bright star alone, a few faint ones far off.
  high: { stars: [[50, 46, 17], [31, 25, 1.6], [69, 27, 1.4], [67, 67, 1.6], [32, 66, 1.2]], lines: [] },
  // الفرقدان: the two guards of the pole.
  pair: { stars: [[38, 32, 4.6], [62, 58, 4.6], [66, 26, 1.4], [32, 64, 1.4]], lines: [[0, 1]] },
  // الشعريان: two bright stars, each with its companion.
  twoPair: {
    stars: [[34, 30, 4.4], [45, 39, 3], [56, 52, 4.4], [67, 62, 3]],
    lines: [[0, 1], [2, 3]],
  },
  // حزام الجبار: three in a row.
  three: { stars: [[34, 58, 4.2], [50, 46, 4.2], [66, 34, 4.2]], lines: [[0, 1], [1, 2]] },
  // بنات نعش: the chain (the plough: three for the handle, four for the bowl).
  straight: {
    stars: [[29, 24, 3.2], [37, 31, 3.2], [44, 39, 3.2], [49, 48, 3.4], [65, 45, 3.4], [68, 60, 3.4], [53, 63, 3.4]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
  },
  // المجرّة: a river of dots.
  flush: { stars: RIVER, lines: [] },
  // الثريّا: a tight cluster.
  fullHouse: {
    stars: [[46, 38, 3.8], [56, 36, 3.2], [52, 46, 4], [42, 50, 3.2], [60, 48, 3], [50, 56, 2.8], [62, 58, 1.6]],
    lines: [],
  },
  // مربّع الفرس: four stars in a square.
  four: { stars: [[34, 30, 4], [66, 30, 4], [66, 62, 4], [34, 62, 4]], lines: [[0, 1], [1, 2], [2, 3], [3, 0]] },
  // الجوزاء: Orion, shoulders, belt and feet.
  straightFlush: {
    stars: [[35, 24, 4.4], [65, 27, 3.6], [44, 47, 3], [50, 45, 3], [56, 43, 3], [38, 67, 3.6], [64, 65, 4.4]],
    lines: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]],
  },
  // الإكليل: the crown's arc.
  five: { stars: CROWN, lines: CROWN.slice(1).map((_, i) => [i, i + 1] as const) },
}
