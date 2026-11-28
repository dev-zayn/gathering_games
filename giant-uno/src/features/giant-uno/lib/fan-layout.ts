// Where each card of a hand goes: overlapping in rows across the phone, each
// card's left part (its corner) showing under the next, rows stacked so the
// row in front shows whole. Pure: the hand's width in, places out.

export interface FanLayout {
  /** A card's width, px. */
  w: number
  /** A card's height, px. */
  h: number
  /** Each card's top-left, in the hand's order. */
  at: { x: number; y: number }[]
  /** The hand's height, px. */
  height: number
}

/** The least a card shows of itself under the next one, px: enough for its corner and a thumb. */
const MIN_STEP = 34
/** How much of a row the row in front leaves showing. */
const ROW_SHOW = 0.5

/** `tall`: a phone with room below the table holds its cards bigger. */
export function fanLayout(n: number, width: number, tall = false): FanLayout {
  const w = Math.min(tall ? 100 : 84, Math.max(52, Math.floor(width / (tall ? 4 : 4.6))))
  const h = Math.round(w * 1.5)
  if (n === 0 || width <= 0) return { w, h, at: [], height: h }
  const perRow = Math.max(1, Math.floor((width - w) / MIN_STEP) + 1)
  const rows = Math.ceil(n / perRow)
  // Spread evenly: the first rows take one more when it does not divide.
  const base = Math.floor(n / rows)
  const extra = n % rows
  const at: { x: number; y: number }[] = []
  for (let r = 0; r < rows; r++) {
    const k = base + (r < extra ? 1 : 0)
    const step = k > 1 ? Math.min(w * 0.92, (width - w) / (k - 1)) : 0
    const span = w + step * (k - 1)
    const x0 = (width - span) / 2
    for (let i = 0; i < k; i++) at.push({ x: x0 + i * step, y: r * h * ROW_SHOW })
  }
  return { w, h, at, height: h + (rows - 1) * h * ROW_SHOW }
}
