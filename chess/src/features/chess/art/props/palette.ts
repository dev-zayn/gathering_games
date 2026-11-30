/** The House of Wisdom's materials, shared by the props. */
export const P = {
  ink: '#24160b',
  ivory: '#f6ead0',
  ivoryShade: '#d9c39a',
  ivoryLight: '#fffaf0',
  brass: '#d6a64a',
  brassShade: '#8a6420',
  brassLight: '#f6d68a',
  walnut: '#9c6a3d',
  walnutShade: '#6b4426',
  walnutLight: '#c08a55',
  turquoise: '#2fa89b',
  turquoiseShade: '#1d7a70',
  turquoiseLight: '#8fdccf',
  glow: '#ffd27a',
  glowCore: '#fff1c4',
  pearl: '#f4efe6',
  wax: '#9e2f25',
  waxLight: '#c8553f',
} as const

/** Every prop's outline: the ink line, round joins and caps. */
export const INK = {
  stroke: P.ink,
  strokeWidth: 3,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

const n = (v: number): string => String(Math.round(v * 100) / 100)

/** An eight-pointed star (two squares, one turned an eighth), as path data. */
export function star8(cx: number, cy: number, outer: number, inner: number): string {
  const pts: string[] = []
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 8
    const r = i % 2 === 0 ? outer : inner
    pts.push(`${i === 0 ? 'M' : 'L'}${n(cx + r * Math.cos(a))} ${n(cy + r * Math.sin(a))}`)
  }
  return `${pts.join('')}Z`
}
