import { dot, oval, ring } from '../geometry'
import type { FaceLook } from '../looks'

const WRINKLES =
  'M32.6 44.4L30.4 43.4M32.6 47.4L30.6 48.4M67.4 44.4L69.6 43.4M67.4 47.4L69.4 48.4M41 55Q39.4 58.4 41.6 61.6M59 55Q60.6 58.4 58.4 61.6'
const FRECKLES = [
  [34.4, 51.6],
  [37.6, 53.2],
  [35.2, 55.4],
  [65.6, 51.6],
  [62.4, 53.2],
  [64.8, 55.4],
] as const

/** The cheeks' blush, and the look's marks: wrinkles, freckles, a beauty mark. */
export function Marks({ look }: { look: FaceLook }) {
  const { extras } = look
  return (
    <>
      <path
        d={oval(36.4, 54, 4.6, 2.7) + oval(63.6, 54, 4.6, 2.7)}
        fill={look.skin.lit}
        fillOpacity={0.5}
        stroke="none"
      />
      {extras.includes('wrinkles') && (
        <path d={WRINKLES} fill="none" stroke={look.skin.shade} strokeWidth={1.7} />
      )}
      {extras.includes('freckles') && (
        <path d={FRECKLES.map(([x, y]) => dot(x, y)).join('')} fill="none" stroke="#c27a55" strokeWidth={1.8} />
      )}
      {extras.includes('mole') && <path d={ring(59.2, 62.4, 1.15)} fill="#2a1a14" stroke="none" />}
    </>
  )
}
