// The rosette's geometry in a 100-unit square, shared by the gate's rosette and the card back.
import { around, n, petal } from '../geom'

export const PETALS = around(12, (deg) => petal(50, 50, deg, 14, 46, 9.5))
export const CROWN = around(12, (deg) => petal(50, 50, deg + 15, 8, 22, 4.4))
export const VEINS = around(12, (deg) => {
  const a = (deg * Math.PI) / 180
  return `M${n(50 + 24 * Math.sin(a))} ${n(50 - 24 * Math.cos(a))}L${n(50 + 38 * Math.sin(a))} ${n(50 - 38 * Math.cos(a))}`
})
