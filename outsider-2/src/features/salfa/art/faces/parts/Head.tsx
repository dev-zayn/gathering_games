import { str } from '../../ink'
import { HEAD, LIT, ring, round2 as n } from '../geometry'
import type { FaceLook } from '../looks'

/** The ears (unless a hijab or a shemagh hides them), the hoops, then the face:
 *  the shaded shape with the lit one inside it. */
export function Head({ look }: { look: FaceLook }) {
  const big = look.extras.includes('bigEars')
  const x = big ? 24.6 : 28.4
  const y = big ? 47 : 48
  const r = big ? 7.8 : 5.4
  const covered = look.head === 'hijab' || look.head === 'shemagh'
  const curl = (cx: number, f: 1 | -1) =>
    str`M${n(cx + f * 1.4)} ${n(y - r * 0.5)}Q${n(cx - f * r * 0.45)} ${n(y)} ${n(cx + f * 1.4)} ${n(y + r * 0.5)}`
  return (
    <>
      {!covered && (
        <>
          <path d={ring(x, y, r) + ring(100 - x, y, r)} fill={look.skin.base} />
          <path
            d={curl(x, 1) + curl(100 - x, -1)}
            fill="none"
            stroke={look.skin.shade}
            strokeWidth={2.2}
          />
        </>
      )}
      {look.extras.includes('hoops') && (
        <>
          <path d={ring(x - 0.6, y + 9, 3.8) + ring(100.6 - x, y + 9, 3.8)} fill="none" strokeWidth={4.4} />
          <path
            d={ring(x - 0.6, y + 9, 3.8) + ring(100.6 - x, y + 9, 3.8)}
            fill="none"
            stroke="#f3cf74"
            strokeWidth={1.9}
          />
        </>
      )}
      <path d={HEAD[look.shape]} fill={look.skin.shade} />
      <path d={HEAD[look.shape]} fill={look.skin.base} stroke="none" transform={LIT} />
    </>
  )
}
