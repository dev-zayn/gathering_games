import { circle, ellipse, n } from '../geom'
import { curl } from './marks'
import { lumps, sym, symLines } from './shapes'
import type { Layer } from './layer'

// Humbaba, the cedar forest's guardian: a grimacing face drawn in one coiled line,
// the way the clay masks from Sippar show him. Frontal, symmetric.

/** An open spiral of `turns` from radius r inward. */
function spiral(cx: number, cy: number, r: number, turns: number, start = 0): string {
  const steps = Math.round(turns * 20)
  const pts = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const a = start + t * turns * Math.PI * 2
    const rr = r * (1 - t * 0.85)
    return `${i === 0 ? 'M' : 'L'}${n(cx + rr * Math.cos(a))} ${n(cy + rr * Math.sin(a))}`
  })
  return pts.join('')
}

const BROW = sym('M50 31Q40 26.5 26 33.5Q27.5 38.5 32.5 38.5Q40 33.5 50 35.5Z')
const NOSE = sym('M50 37L45 53Q43.6 58 47 59L50 58Z')
const MOUTH = sym('M50 64.5L34 62.6Q28 64 30 70Q34 77 50 77Z')
const EYES = ellipse(38.5, 45, 6, 4.6) + ellipse(61.5, 45, 6, 4.6)
const TEETH = sym('M33.6 64L38 64.2L37.2 68.4L34.6 68ZM39.6 64.4L44.4 64.6L43.8 69L40.2 68.8ZM46 64.8L50 64.8V69.4L45.6 69.2Z')

export const HUMBABA: Layer[] = [
  {
    parts: [lumps(50, 52, 37, 18, 2.4), ellipse(50, 53, 27.5, 31), BROW, NOSE],
    cuts: [
      spiral(31.5, 56.5, 5.2, 1.6, Math.PI),
      spiral(68.5, 56.5, 5.2, 1.6, 0),
      symLines('M30 26Q38 20 50 22M33 82Q41 86 50 85M27 46Q24 52 26 60M38 80Q36 74 30 73'),
      curl(50, 27.5, 2.6),
    ].join(''),
    holes: EYES + MOUTH,
  },
  { parts: [circle(38.5, 45, 2.5), circle(61.5, 45, 2.5), TEETH], rim: 0.7, edge: 0.9 },
]
