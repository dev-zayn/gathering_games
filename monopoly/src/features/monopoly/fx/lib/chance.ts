// Theatre's dice, not the game's: which way a coin spins. Never used for anything that matters.

export const randomBetween = (a: number, b: number): number => a + Math.random() * (b - a)
export const randomSign = (): number => (Math.random() < 0.5 ? -1 : 1)
