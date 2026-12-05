// The art's colours: the tiles' ivory and ink, the bulbs' amber (kit name: brass), and the
// four chalk colours that mark the seats (the chips in the terrazzo). Keep in step with
// the tokens in src/index.css.

export const INK = '#1d1a16'
export const IVORY = { lit: '#fffbf1', base: '#f7f1e3', edge: '#d9ccae', deep: '#b9a983' } as const
export const BRASS = { lit: '#ffe08f', base: '#f5b942', deep: '#a8690f' } as const
export const ENAMEL = { lit: '#2a5c58', base: '#12403e', deep: '#082221' } as const
export const CHALK = '#f1efe6'

/** The seats' chalk colours: coral, sky, ochre, mint. */
export const TONES = [
  { base: '#ff8a73', lit: '#ffbcae', deep: '#b4452f' },
  { base: '#72b8ee', lit: '#b6dcff', deep: '#2f6fa8' },
  { base: '#f4c752', lit: '#ffe49c', deep: '#a77d12' },
  { base: '#7ed6a8', lit: '#c0f4d8', deep: '#2f8a5c' },
] as const

/** A five-pointed star's path, centred at (cx, cy). */
export function starPath(cx: number, cy: number, r: number, inner: number): string {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : inner
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
}
