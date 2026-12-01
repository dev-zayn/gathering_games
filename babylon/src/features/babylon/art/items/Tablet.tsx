import { n, rrect, star } from '../geom'
import { P } from '../palette'
import { Relief } from '../Relief'
import type { Tone } from '../tones'
import { SKIES } from './constellations'
import type { HandType } from '@shared/run/types'

/** A tablet's clay: its cream face, a fired lit edge, a baked shade. */
const CLAY: Tone = { base: P.tablet, lit: P.ivory, shade: P.tabletDeep, line: P.clayDark }

/** The tablet: a pillow of clay, its sides a little swollen. */
const BODY =
  'M24 9Q50 6.6 76 9Q83.4 9.8 84 17Q85.6 50 84 83Q83.4 90.2 76 91Q50 93.4 24 91Q16.6 90.2 16 83Q14.4 50 16 17Q16.6 9.8 24 9Z'
const SKY = rrect(24.5, 16.5, 51, 59, 5)
/** A line of signs under the sky. */
/** The Milky Way's faint band, under its dots. */
const GALAXY = 'M30 70Q36 52 44 50Q54 50 58 38Q63 26 70 21'
const SIGNS = 'M27 83.5H36M39 83.5H45M48 83.5H58M61 83.5H66M69 83.5H73'

/** A star tablet: a clay tablet with its constellation in gold on an incised night panel. */
export function Tablet({ hand }: { hand: HandType }) {
  const sky = SKIES[hand]
  return (
    <g>
      <Relief figure={{ parts: [BODY] }} tone={CLAY} rim={1.8} edge={1.8} />
      <path d={SKY} fill={P.clayDark} />
      <path d={SKY} fill="none" stroke={P.clayDeep} strokeWidth={1.6} transform="translate(0.6 0.6)" />
      <path d={SKY} fill="none" stroke={P.ink} strokeWidth={1.2} />
      {hand === 'flush' && <path d={GALAXY} fill="none" stroke={P.gold} strokeOpacity={0.16} strokeWidth={13} strokeLinecap="round" />}
      {hand === 'high' && <circle cx={50} cy={46} r={12} fill={P.gold} fillOpacity={0.16} />}
      <path d={SIGNS} stroke={P.tabletDeep} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="2.6 1.6" />
      <g stroke={P.gold} strokeWidth={1.3} strokeOpacity={0.75}>
        {sky.lines.map(([a, b]) => {
          const s = sky.stars[a]
          const t = sky.stars[b]
          if (!s || !t) return null
          return <line key={`${String(a)}-${String(b)}`} x1={s[0]} y1={s[1]} x2={t[0]} y2={t[1]} />
        })}
      </g>
      {sky.stars.map(([x, y, r]) =>
        r >= 5 ? (
          <g key={`${n(x)}-${n(y)}`}>
            <path d={star(x, y, 8, r, r * 0.38)} fill={P.gold} />
            <path d={star(x, y, 8, r * 0.55, r * 0.22, Math.PI / 8)} fill={P.goldLit} />
          </g>
        ) : (
          <g key={`${n(x)}-${n(y)}`}>
            <circle cx={x} cy={y} r={r} fill={P.gold} />
            {r >= 2.8 && <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.45} fill={P.goldLit} />}
          </g>
        ),
      )}
    </g>
  )
}
