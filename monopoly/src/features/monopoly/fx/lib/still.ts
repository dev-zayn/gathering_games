/** The player asked for less movement: the camera holds still, meaning stays. */
export const isStill = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches
