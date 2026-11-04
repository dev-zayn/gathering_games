/** Where a gavel's head comes down, from its pin: it lies flat at the blow. */
export const gavelStrike = (pin: { x: number; y: number }, size: number): { x: number; y: number } => ({ x: pin.x - size * 0.62, y: pin.y + size * 0.24 })
