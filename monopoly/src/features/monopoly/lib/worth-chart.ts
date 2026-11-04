// The worth chart's shapes: one hand-drawn line per player over the rounds, with
// their labels pushed apart at the right edge. Pure: numbers in, SVG path out.

export const CHART = { width: 320, height: 150, top: 10, bottom: 8, left: 6, right: 66, labelGap: 17 } as const

export interface SeriesIn {
  id: string
  values: readonly number[]
}

export interface SeriesOut {
  id: string
  /** The line, smoothed through its points with a little wobble of the hand. */
  path: string
  endX: number
  endY: number
  /** Where its label sits, clear of the others. */
  labelY: number
  last: number
}

/** The same wobble on every phone: a sine hash of the point's place. */
const wobble = (seed: number) => {
  const h = Math.sin(seed * 12.9898) * 43758.5453
  return (h - Math.floor(h) - 0.5) * 2.4
}

function smooth(points: readonly (readonly [number, number])[]): string {
  const first = points[0]
  if (!first) return ''
  let d = `M${first[0].toFixed(1)} ${first[1].toFixed(1)}`
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const b = points[i]
    if (!a || !b) continue
    const mid = (a[0] + b[0]) / 2
    d += ` C${mid.toFixed(1)} ${a[1].toFixed(1)} ${mid.toFixed(1)} ${b[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`
  }
  return d
}

/** Labels at their line's end, pushed down until none overlaps, then the stack pulled back inside. */
function spread(ys: number[], gap: number, top: number, bottom: number): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y)
  let at = top
  for (const o of order) {
    o.y = Math.max(o.y, at)
    at = o.y + gap
  }
  let over = (order[order.length - 1]?.y ?? 0) - bottom
  for (let k = order.length - 1; k >= 0 && over > 0; k--) {
    const o = order[k]
    if (!o) continue
    o.y -= over
    const prev = order[k - 1]
    over = prev ? prev.y + gap - o.y : 0
  }
  const out = [...ys]
  for (const o of order) out[o.i] = o.y
  return out
}

export function chartSeries(series: readonly SeriesIn[]): SeriesOut[] {
  const { width, height, top, bottom, left, right, labelGap } = CHART
  const all = series.flatMap((s) => s.values)
  const hi = Math.max(1, ...all)
  const rounds = Math.max(2, ...series.map((s) => s.values.length))
  const x = (i: number) => left + (i / (rounds - 1)) * (width - left - right)
  const y = (v: number) => top + (1 - v / hi) * (height - top - bottom)
  const drawn = series.map((s, si) => {
    const points = s.values.map((v, i) => [x(i), y(v) + (i === 0 || i === s.values.length - 1 ? 0 : wobble(si * 31 + i))] as const)
    const end = points[points.length - 1] ?? ([left, height - bottom] as const)
    return { id: s.id, path: smooth(points), endX: end[0], endY: end[1], last: s.values[s.values.length - 1] ?? 0 }
  })
  const labels = spread(drawn.map((d) => d.endY), labelGap, top, height - bottom)
  return drawn.map((d, i) => ({ ...d, labelY: labels[i] ?? d.endY }))
}
