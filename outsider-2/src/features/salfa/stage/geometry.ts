// Where the seats sit round the rug, in the stage's own pixels: an ellipse
// inside the box, the first seat (this phone's) at the bottom, the rest going
// round in the order of play.

export interface SeatSpot {
  x: number
  y: number
}

export interface Layout {
  /** A seat's width, the face and its cushion. */
  size: number
  spots: SeatSpot[]
  /** The rug's box, centred. */
  rug: { w: number; h: number }
}

/** Seats get smaller as the circle fills. */
export function seatSize(n: number, w: number): number {
  const base = n <= 4 ? 84 : n <= 6 ? 74 : n <= 8 ? 64 : n <= 10 ? 56 : 50
  return Math.round(Math.min(base, w / 5))
}

export function layout(n: number, w: number, h: number): Layout {
  const size = seatSize(n, w)
  // The name under a face needs room: the ellipse stays a seat in from every edge.
  const rx = Math.max(40, w / 2 - size * 0.62)
  const ry = Math.max(40, h / 2 - size * 0.72)
  const spots: SeatSpot[] = []
  for (let i = 0; i < n; i++) {
    const a = Math.PI / 2 + (i * 2 * Math.PI) / Math.max(1, n)
    spots.push({ x: w / 2 + rx * Math.cos(a), y: h / 2 + ry * Math.sin(a) })
  }
  // The rug fills the ellipse's middle at its own 300 × 420 shape.
  const rw = Math.min(rx * 1.55, ((ry * 1.55) * 300) / 420)
  return { size, spots, rug: { w: rw, h: (rw * 420) / 300 } }
}
