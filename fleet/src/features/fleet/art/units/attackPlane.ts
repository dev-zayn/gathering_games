import { curve, rect, type Pt } from '../kit'
import { bar, engines, sym, type Craft } from './parts'

// القاذفة from above, 400 × 100, nose to the right: a heavy four-engined bomber, its
// broad straight wings across nearly the whole cell, the propellers a pale blur, a
// glazed nose, a gun dome on its back and one in its tail, a wide tailplane, yellow
// wingtips and a band.

const FUSELAGE: Pt[] = [[16, 47.5], [22, 44], [44, 40.5], [90, 39], [318, 39], ...curve([318, 39], [382, 39], [396, 50], 8)]
const WING: Pt[] = [[190, 42], [208, 8.5], [214, 5.5], [246, 5.5], [252, 8], [280, 42]]
const TAIL: Pt[] = [[24, 46], [32, 20], [38, 17.5], [56, 17.5], [62, 20.5], [82, 46]]

export const ATTACK_PLANE: Craft = {
  shadow: [6, 5],
  parts: [
    sym(TAIL, { lit: 3 }),
    sym(WING, { lit: 4 }),
    // the wingtips' yellow, the seams across the wings
    { d: `${rect(214, 6.5, 34, 5.5)}${rect(214, 88, 34, 5.5)}`, stuff: 'mark' },
    { d: 'M206 26H262M206 74H262', stuff: 'line', w: 1.4, opacity: 0.4 },
    ...engines(238, 278, 18.5, 13),
    ...engines(244, 286, 33, 13),
    sym(FUSELAGE, { lit: 3.5 }),
    // the tail fin's ridge, the band, the gun domes, the cockpit and the glazed nose
    { d: sym(bar(14, 70, 50, 4.4)).d, stuff: 'dark', w: 2 },
    { d: rect(114, 39.6, 10, 20.8), stuff: 'mark' },
    { d: sym([[10, 47], [16, 45], [20, 50]]).d, stuff: 'glass', w: 2 },
    sym([[296, 50], [297, 45.5], [301, 43.6], [307, 43.6], [311, 45.5], [312, 50]], { stuff: 'glass', lit: 1.6, w: 2.2 }),
    sym([[338, 50], [342, 44.5], [350, 43], [363, 43.5], [369, 47], [370, 50]], { stuff: 'glass', lit: 2, w: 2.4 }),
    sym([[379, 45.6], [387, 45.6], [396, 50]], { stuff: 'glass', lit: 1.6, w: 2.2 }),
  ],
  scorch: [
    [226, 24, 11],
    [232, 76, 12],
    [150, 50, 9],
    [64, 34, 8],
  ],
}
