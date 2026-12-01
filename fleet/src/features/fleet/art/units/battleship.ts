import { circle, curve, rect, type Pt } from '../kit'
import { bar, facingLeft, oval, sym, type Craft } from './parts'
import type { Part } from './Solid'

// البارجة from above, 500 × 100, bow to the right: a long hull drawn to a clipper
// bow, three twin-gun turrets (two forward, one aft facing astern), a stepped
// superstructure with its funnel and mast, a deck ring on the stern.

const HULL: Pt[] = [[12, 47], [13, 38], [19, 29], [32, 22.5], [52, 19.5], [330, 19], ...curve([330, 19], [440, 19], [494, 50], 10)]
const DECK: Pt[] = [[24, 47], [26, 39], [32, 32], [44, 27.5], [60, 26], [330, 26], ...curve([330, 26], [430, 26], [474, 50], 8)]

/** A twin-gun turret at cx, its guns forward (right) or astern. */
function turret(cx: number, astern = false): Part[] {
  const face = (h: Pt[]): Pt[] => (astern ? facingLeft(h, cx) : h)
  const body: Pt[] = [[cx - 17, 50], [cx - 16, 43], [cx - 12, 38.5], [cx - 6, 36], [cx + 9, 36], [cx + 16, 40], [cx + 18.5, 46]]
  return [
    sym(face(bar(cx + 10, cx + 47, 45, 5)), { axis: 45, lit: 1.6, w: 2.5 }),
    sym(face(bar(cx + 10, cx + 47, 55, 5)), { axis: 55, lit: 1.6, w: 2.5 }),
    sym(face(body), { lit: 3.5 }),
    { d: rect(astern ? cx + 7 : cx - 11, 33, 4, 34), stuff: 'dark', w: 2.2 },
  ]
}

const gun = (x: number, y: number): Part => ({ d: circle(x, y, 4), stuff: 'dark', w: 2.2 })

export const BATTLESHIP: Craft = {
  shadow: [4, 5],
  parts: [
    sym(HULL, { lit: 5 }),
    { d: sym(DECK).d, stuff: 'line', w: 1.6, opacity: 0.55 },
    // the stern's deck ring and the bow's hawse pipes
    { d: `${circle(50, 50, 13)}${circle(50, 50, 9)}`, stuff: 'mark' },
    { d: `${circle(452, 42.5, 2.6)}${circle(452, 57.5, 2.6)}`, stuff: 'hole', w: 0 },
    // the secondary guns along the beam
    gun(168, 27.5),
    gun(168, 72.5),
    gun(292, 27.5),
    gun(292, 72.5),
    ...turret(112, true),
    // the superstructure: the deckhouse, the funnel, the mast, the bridge
    sym([[146, 50], [148, 41], [154, 33.5], [262, 33.5], [272, 36], [280, 42], [282, 50]], { stuff: 'pale', lit: 3 }),
    sym(oval(196, 50, 15, 11.5), { stuff: 'dark', lit: 2.5 }),
    { d: sym(oval(198, 50, 9, 6.5)).d, stuff: 'hole', w: 0 },
    { d: rect(225, 29.5, 3.4, 41), stuff: 'dark', w: 2 },
    { d: circle(226.7, 50, 4.2), stuff: 'dark', w: 2 },
    sym([[238, 50], [240, 42], [245, 38], [264, 38], [273, 41.5], [278, 50]], { stuff: 'pale', lit: 2.5 }),
    { d: sym([[266, 39.4], [272.5, 41.8], [276.6, 50]]).d, stuff: 'glass', w: 0 },
    ...turret(318),
    ...turret(384),
  ],
  scorch: [
    [88, 40, 13],
    [226, 60, 15],
    [350, 42, 12],
    [440, 54, 9],
  ],
}
