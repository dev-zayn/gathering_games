import { curve, rect, type Pt } from '../kit'
import { bar, sym, type Craft } from './parts'

// المقاتلة from above, 300 × 100, nose to the right: a swept-wing jet, the wings
// raked back from the intakes, a teardrop canopy, a needle nose, a missile on each
// wingtip, small swept tailplanes and one nozzle.

const FUSELAGE: Pt[] = [[12, 44.5], [20, 40.5], [70, 39], [170, 39], [204, 40.5], ...curve([204, 40.5], [262, 43], [297, 50], 9)]
const WING: Pt[] = [[82, 41], [100, 10.5], [108, 8.5], [122, 8.5], [214, 41]]
const TAIL: Pt[] = [[16, 42], [28, 21], [34, 19.5], [42, 19.5], [70, 42]]
const INTAKE: Pt[] = [[160, 36], [190, 36], [198, 39], [200, 42]]

/** A missile on a wingtip, along y. */
const missile = (y: number) => sym([...bar(100, 140, y, 4.2), [146, y]], { axis: y, stuff: 'pale', lit: 1.4, w: 2 })

export const FIGHTER: Craft = {
  shadow: [7, 5],
  parts: [
    sym(TAIL, { lit: 3 }),
    sym(WING, { lit: 4 }),
    missile(7.5),
    missile(92.5),
    { d: `${rect(112, 10.5, 9, 5)}${rect(112, 84.5, 9, 5)}`, stuff: 'mark' },
    { d: 'M110 24L176 34M110 76L176 66', stuff: 'line', w: 1.4, opacity: 0.45 },
    sym(INTAKE, { stuff: 'dark', lit: 0, w: 2.4 }),
    sym(FUSELAGE, { lit: 3.5 }),
    { d: sym([[6, 45.5], [16, 44], [16, 50]]).d, stuff: 'dark', w: 2.2 },
    { d: sym(bar(22, 72, 50, 3.4)).d, stuff: 'dark', w: 1.8 },
    { d: sym([[262, 46.2], [282, 47.6], [297, 50]]).d, stuff: 'dark', w: 2 },
    sym([[200, 50], [206, 45.5], [222, 43.2], [240, 43.6], [254, 46.6], [258, 50]], { stuff: 'glass', lit: 2, w: 2.4 }),
  ],
  scorch: [
    [128, 24, 9],
    [140, 72, 10],
    [196, 50, 8],
    [52, 52, 7],
  ],
}
