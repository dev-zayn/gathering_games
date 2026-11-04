// Six rounds to a day: the wash over the board and whether the lamps are on.

export type Phase = 'dawn' | 'day' | 'dusk' | 'night'

const CYCLE: readonly Phase[] = ['dawn', 'day', 'day', 'dusk', 'night', 'night']

export const phaseOf = (round: number): Phase => CYCLE[((round % CYCLE.length) + CYCLE.length) % CYCLE.length] ?? 'day'

/** Windows light up at night. */
export const isLit = (p: Phase): boolean => p === 'night'

/** Street lamps come on a little earlier. */
export const lampsOn = (p: Phase): boolean => p === 'night' || p === 'dusk'
