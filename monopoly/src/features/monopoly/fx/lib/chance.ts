// Theatre's dice, not the game's: which way a coin spins. Never used for anything that matters.

export const randomBetween = (a: number, b: number): number => a + Math.random() * (b - a)
export const randomSign = (): number => (Math.random() < 0.5 ? -1 : 1)
/** A face to show on dice that are not a roll (in the fist, on the key): never the same two every time. */
export const randomFace = (): number => 1 + Math.floor(Math.random() * 6)
