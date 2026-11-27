import { str } from '../../ink'
import { EYE_L, EYE_R, EYE_Y, both, oval, ring, round2 as n } from '../geometry'
import type { FaceLook } from '../looks'
import type { Mood } from '../moods'

const WHITE = '#ffffff'

/** Both eyes in the mood's shape, inside the blink (`.face-blink` squashes them shut
 *  for a beat under `.live`; at rest they're open). */
export function Eyes({ look, mood }: { look: FaceLook; mood: Mood }) {
  const s = look.eyes
  const lash = (rx: number, ry: number, dy = 0) =>
    look.extras.includes('lashes') && (
      <path
        d={both((cx, f) => {
          const x = cx - f * rx * 0.72
          const y = EYE_Y + dy - ry * 0.72
          return str`M${n(x)} ${n(y)}l${n(-f * 2.4)} ${n(-1.5)}`
        })}
        fill="none"
        strokeWidth={2}
      />
    )

  if (mood === 'happy') {
    return (
      <g className="face-blink">
        <path
          d={both((cx) => str`M${n(cx - 4.4 * s)} ${n(EYE_Y + 1.6)}Q${n(cx)} ${n(EYE_Y - 4.6 * s)} ${n(cx + 4.4 * s)} ${n(EYE_Y + 1.6)}`)}
          fill="none"
          strokeWidth={3.2}
        />
      </g>
    )
  }

  if (mood === 'think' || mood === 'shock') {
    const shock = mood === 'shock'
    const rx = (shock ? 5.6 : 4.5) * s
    const ry = (shock ? 5.9 : 5.1) * s
    const pr = (shock ? 1.9 : 2.5) * s
    const px = shock ? 0 : 1.7 * s
    const py = shock ? 0 : -2.3 * s
    return (
      <g className="face-blink">
        <path d={oval(EYE_L, EYE_Y, rx, ry) + oval(EYE_R, EYE_Y, rx, ry)} fill={WHITE} strokeWidth={2.2} />
        <path
          d={ring(EYE_L + px, EYE_Y + py, pr) + ring(EYE_R + px, EYE_Y + py, pr)}
          fill="#2a1a14"
          stroke="none"
        />
        {lash(rx, ry)}
      </g>
    )
  }

  if (mood === 'smug') {
    const r = 4.5 * s
    const half = (cx: number) =>
      str`M${n(cx - r)} ${n(EYE_Y)}H${n(cx + r)}A${n(r)} ${n(r * 0.92)} 0 0 1 ${n(cx - r)} ${n(EYE_Y)}Z`
    return (
      <g className="face-blink">
        <path d={half(EYE_L) + half(EYE_R)} fill={WHITE} strokeWidth={2.2} />
        <path
          d={ring(EYE_L - 1.3 * s, EYE_Y + 1.9 * s, 2.1 * s) + ring(EYE_R - 1.3 * s, EYE_Y + 1.9 * s, 2.1 * s)}
          fill="#2a1a14"
          stroke="none"
        />
        <path
          d={both((cx) => str`M${n(cx - r - 1)} ${n(EYE_Y - 0.2)}H${n(cx + r + 1)}`)}
          fill="none"
          strokeWidth={3.4}
        />
        {lash(r, 0.4)}
      </g>
    )
  }

  // dot eyes: calm, talk, sweat and sad (lower, with a bigger, wetter shine)
  const sad = mood === 'sad'
  const r = (mood === 'sweat' ? 3.2 : 3.6) * s
  const y = EYE_Y + (sad ? 1.2 : 0)
  const hr = (sad ? 1.6 : 1.25) * s
  return (
    <g className="face-blink">
      <path d={ring(EYE_L, y, r) + ring(EYE_R, y, r)} fill="#2a1a14" stroke="none" />
      <path
        d={ring(EYE_L - 1.1 * s, y - 1.3 * s, hr) + ring(EYE_R - 1.1 * s, y - 1.3 * s, hr)}
        fill={WHITE}
        stroke="none"
      />
      {lash(r, r, sad ? 1.2 : 0)}
    </g>
  )
}
