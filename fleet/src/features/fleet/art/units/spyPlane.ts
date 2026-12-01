import { circle, curve, rect, type Pt } from '../kit'
import { bar, engines, oval, sym, type Craft } from './parts'

// طائرة الاستطلاع from above, 300 × 100, nose to the right: a slim fuselage under long
// glider wings tip to tip, a big radar dome on its back with a dark band, two
// propeller engines, a T-tail.

const FUSELAGE: Pt[] = [[12, 47.5], [18, 45], [36, 43], [236, 43], ...curve([236, 43], [284, 43], [293, 50], 8)]
const WING: Pt[] = [[150, 43], [160, 6], [164, 4], [176, 4], [180, 6], [184, 43]]
const TAIL: Pt[] = [[14, 46], [20, 26], [25, 24], [36, 24], [41, 26], [46, 46]]

export const SPY_PLANE: Craft = {
  shadow: [6, 5],
  parts: [
    sym(TAIL, { lit: 3 }),
    sym(WING, { lit: 3.5 }),
    { d: `${rect(162, 5, 16, 5)}${rect(162, 90, 16, 5)}`, stuff: 'mark' },
    ...engines(166, 198, 29, 11),
    sym(FUSELAGE, { lit: 3 }),
    { d: sym(bar(10, 46, 50, 3.6)).d, stuff: 'dark', w: 1.8 },
    sym([[250, 50], [254, 45.5], [266, 45], [274, 47.5], [276, 50]], { stuff: 'glass', lit: 1.6, w: 2.2 }),
    // the radar dome, its band and its pivot
    sym(oval(98, 50, 25, 25, 16), { stuff: 'pale', lit: 3.5 }),
    { d: rect(74, 46, 48, 8), stuff: 'dark', w: 0 },
    { d: sym(oval(98, 50, 25, 25, 16)).d, stuff: 'line', w: 3.2 },
    { d: circle(98, 50, 4), stuff: 'dark', w: 1.8 },
  ],
  scorch: [
    [98, 40, 12],
    [168, 22, 8],
    [172, 78, 8],
    [224, 50, 7],
  ],
}
