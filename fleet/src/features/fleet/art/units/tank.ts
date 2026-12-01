import { circle, type Pt } from '../kit'
import { sym, type Craft } from './parts'
import type { Part } from './Solid'

// الدبابة from above, 200 × 100, gun to the right: two tracks with their treads, the
// hull with its engine grille astern, a sloped turret with a hatch and a chevron, the
// gun along the length with its muzzle brake.

const HULL: Pt[] = [[12, 23], [176, 23], [188, 31], [192, 42], [192, 50]]
const TURRET: Pt[] = [[52, 50], [53, 39], [60, 31], [100, 29], [116, 34.5], [123, 42], [124, 50]]
const GUN: Pt[] = [[118, 46.6], [178, 46.6], [178, 44.2], [195, 44.2], [195, 50]]

/** A track from x 8 to 192 centred on y, its treads ruled across. */
function track(y: number): Part[] {
  const half: Pt[] = [[8, y - 4], [10, y - 9], [14, y - 11], [186, y - 11], [190, y - 9], [192, y - 4], [192, y]]
  const treads = Array.from({ length: 19 }, (_, i) => `M${String(15 + i * 9.4)} ${String(y - 10)}V${String(y + 10)}`).join('')
  return [sym(half, { axis: y, stuff: 'dark', lit: 2.2 }), { d: treads, stuff: 'line', w: 2.2, opacity: 0.75 }]
}

export const TANK: Craft = {
  shadow: [4, 4],
  parts: [
    ...track(19.5),
    ...track(80.5),
    sym(HULL, { lit: 3.5 }),
    { d: 'M24 34V66M31 34V66M38 34V66M45 34V66', stuff: 'line', w: 2, opacity: 0.6 },
    sym(GUN, { lit: 1.6, w: 2.6 }),
    sym(TURRET, { lit: 3.5 }),
    { d: 'M86 41L95 50L86 59H80L89 50L80 41Z', stuff: 'mark' },
    { d: circle(70, 41, 7.5), stuff: 'pale', w: 2.4 },
    { d: circle(70, 41, 3.4), stuff: 'hole', w: 0 },
    { d: sym([[100, 58], [106, 58], [108, 60]], { axis: 60 }).d, stuff: 'dark', w: 1.8 },
  ],
  scorch: [
    [40, 46, 11],
    [96, 56, 10],
    [160, 38, 8],
  ],
}
