import type { Part, Profile } from './lathe'

/** A turned part from its top point and its steps down the right-hand edge. */
export const turned = (from: Profile['from'], ...steps: Profile['down']): Part => ({
  kind: 'lathe',
  profile: { from, down: steps },
})

/** The brass band, a thin ring of the given half-width from `top` to `bottom`. */
export const brassRing = (r: number, top: number, bottom: number): Part => ({
  kind: 'lathe',
  brass: true,
  profile: {
    from: [r - 1, top],
    down: [
      [r, top, r, top + 1],
      [r, bottom - 1],
      [r, bottom, r - 1, bottom],
    ],
  },
})

/** The stand every piece shares, `rf` its half-width: a cushion on a bevelled
 *  foot whose bottom is y = 92. Listed after the parts above it, so it is in front. */
export const base = (rf: number): Part[] => [
  turned([rf - 11, 78.5], [rf - 5, 78.5, rf - 3, 80.5, rf - 3, 82.2], [rf - 3, 84, rf - 5, 85.5, rf - 7, 85.5]),
  turned([rf - 3, 84.5], [rf - 1, 84.5, rf, 85.8, rf, 87.5], [rf, 92]),
]

/** A flaring stem from the collar (half-width `r`, at `top`) down to the cushion. */
export const stem = (r: number, top: number, rf: number): Part =>
  turned([r, top], [r + 0.4, top + (79 - top) * 0.45, r + 2.5, 74.5, rf - 10, 79])

/** A collar: a rounded disc of half-width `r` between `top` and `bottom`. */
export const disc = (r: number, top: number, bottom: number): Part => {
  const mid = (top + bottom) / 2
  return turned([r - 3, top], [r - 0.6, top, r, mid - 1.6, r, mid], [r, mid + 1.6, r - 0.6, bottom, r - 3, bottom])
}
