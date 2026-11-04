// The banknote's engraved lines: pure geometry, drawn as path strings.

const n = (v: number) => v.toFixed(1)

/** A closed rosette: a circle of radius `r` rippling `lobes` times by `amp`. */
export function rosette(cx: number, cy: number, r: number, amp: number, lobes: number, phase = 0): string {
  const steps = lobes * 8
  let d = ''
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const rad = r + amp * Math.cos(lobes * t + phase)
    d += `${i === 0 ? 'M' : 'L'}${n(cx + rad * Math.cos(t))} ${n(cy + rad * Math.sin(t))}`
  }
  return `${d}Z`
}

/** A sine wave across a note, from `x0` to `x1`. */
export function wave(x0: number, x1: number, y: number, amp: number, period: number, phase = 0): string {
  const steps = Math.ceil((x1 - x0) / 2)
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps
    const yy = y + amp * Math.sin((x / period) * Math.PI * 2 + phase)
    d += `${i === 0 ? 'M' : 'L'}${n(x)} ${n(yy)}`
  }
  return d
}
