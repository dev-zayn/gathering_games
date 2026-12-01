// Numbers as the game writes them: Latin digits, thousands grouped («12,450»),
// the endless run's huge ones in short («3.2e12»).

const GROUPED = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export function num(n: number): string {
  if (!Number.isFinite(n)) return '∞'
  if (Math.abs(n) >= 1e12) return n.toExponential(1).replace('+', '')
  return GROUPED.format(Math.floor(n))
}

/** «+3» kept whole in an Arabic line (an isolate), or the bidi algorithm turns it into «3+». */
export const plus = (n: number | string): string => `\u2066+${String(n)}\u2069`

/** A sentence's «+12», «×1.5», «60» each kept whole (isolated): an Arabic line otherwise shows «12+». */
export const bidi = (text: string): string => text.replace(/[+×]?\d[\d.,]*/g, (m) => `\u2066${m}\u2069`)

/** A mult with at most one decimal. */
export const mult = (n: number): string => (Number.isInteger(n) ? num(n) : n.toFixed(1))
