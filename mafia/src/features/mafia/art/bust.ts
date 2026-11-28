// The one figure every portrait is cut from (viewBox 0 0 100 100): shoulders
// filling the bottom, a neck, an oval head, the ears; each role dresses it.

export const SHOULDERS = 'M6 100 C7 86 14 78 30 72 Q40 69 50 69 Q60 69 70 72 C86 78 93 86 94 100 Z'
export const NECK = 'M42 56 L42 72 Q50 76 58 72 L58 56 Z'
/** The head's centre and radii. */
export const HEAD = { cx: 50, cy: 46, rx: 15, ry: 18 } as const
/** The half of the face away from the lamp. */
export const FACE_SHADE = 'M50 28 Q65 28 65 46 Q65 64 50 64 Q57 56 57 46 Q57 34 50 28 Z'

/** The outline every drawn shape takes. */
export const OUTLINE = { strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
