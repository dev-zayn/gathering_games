import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { str } from './ink'

const FAR = '#1d3274'
const NEAR = '#0b1538'
const WOOD = '#263a7d'
const WARM = '#ffd978'

// Far: blocks and the Baghdad tower with its saucer.
const FAR_CITY =
  'M0 120V84H18V70H44V88H64V62H92V82H118V56H140V78H176V66H206V82H250V50H274V80H292V40H303V24H298Q298 18 308 18V6H312V18Q322 18 322 24H317V40H328V76H352V58H378V72H400V120Z'
const FAR_WINDOWS = [
  [123, 61], [133, 61], [183, 72], [195, 72], [256, 57], [266, 57], [256, 68], [266, 68],
  [298, 46], [308, 46], [319, 46], [298, 57], [319, 57],
] as const

// The bridge: a deck on three even arches, its lamps over the keystones.
const BRIDGE = 'M128 92H292V120H284Q284 102 262 102Q240 102 240 120H232Q232 102 210 102Q188 102 188 120H180Q180 102 158 102Q136 102 136 120H128Z'
const RAIL = 'M130 86H290M134 92V86M146 92V86M170 92V86M182 92V86M198 92V86M222 92V86M234 92V86M250 92V86M274 92V86M286 92V86'
const LAMPS = [158, 210, 262] as const
const GLINTS = 'M146 116H158M166 118H172M198 116H212M218 118H224M250 116H262M270 118H276'

// The palms: one blade, turned and mirrored round the crown.
const BLADE = 'M0 0C8 -11 23 -12 31 4C22 -3 10 -3 0 0Z'
const BLADES = [
  [1, 12], [1, -18], [1, -48], [-1, 12], [-1, -18], [-1, -48], [1, -82],
] as const
const PALMS = [
  { x: 14, y: 54, s: 0.85, foot: 82 },
  { x: 112, y: 42, s: 0.95, foot: 78 },
  { x: 142, y: 62, s: 0.72, foot: 94 },
  { x: 280, y: 58, s: 0.8, foot: 94 },
  { x: 388, y: 40, s: 1, foot: 76 },
] as const

// The near row: brick houses with a shanasheel box hung out on each.
const HOUSES = [
  { x: 0, y: 80, w: 38, lit: [true, false, true] },
  { x: 38, y: 62, w: 46, lit: [false, true, true] },
  { x: 84, y: 76, w: 46, lit: [true, true, false] },
  { x: 288, y: 76, w: 40, lit: [false, true, false] },
  { x: 328, y: 62, w: 44, lit: [true, false, true] },
  { x: 372, y: 74, w: 30, lit: [true, true, false] },
] as const

/** A Baghdad evening behind the end screen: palms, shanasheel houses, the bridge, the tower.
 *  Its windows twinkle under `.live`. Sits flush on the bottom edge. */
export function Skyline({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 400 120" className={cn('art', className)} style={style} aria-hidden>
      <path d={FAR_CITY} fill={FAR} />
      <path d="M296 24H324" fill="none" stroke={FAR} strokeWidth={6} strokeLinecap="round" />
      {FAR_WINDOWS.map(([x, y], i) => (
        <rect
          key={str`${x}-${y}`}
          x={x}
          y={y}
          width={3.5}
          height={5}
          fill={WARM}
          opacity={0.75}
          className={str`pr-skyline-win pr-skyline-win-${i % 3}`}
        />
      ))}
      {/* the river under the bridge */}
      <rect x={126} y={112} width={168} height={8} fill="#2b4aa0" />
      <path d={GLINTS} fill="none" stroke={WARM} strokeWidth={1.4} strokeLinecap="round" opacity={0.7} />
      {/* the palms, behind the near row */}
      {PALMS.map((p) => (
        <g key={p.x} fill={NEAR}>
          <path d={str`M${p.x - 1.5} ${p.y}Q${p.x + 1} ${(p.y + p.foot) / 2} ${p.x - 2.5} ${p.foot}H${p.x + 2.5}Q${p.x + 4} ${(p.y + p.foot) / 2} ${p.x + 1.5} ${p.y}Z`} />
          {BLADES.map(([flip, turn]) => (
            <path key={str`${flip}${turn}`} d={BLADE} transform={str`translate(${p.x} ${p.y}) scale(${flip * p.s} ${p.s}) rotate(${turn})`} />
          ))}
        </g>
      ))}
      {/* the bridge */}
      <path d={BRIDGE} fill={NEAR} />
      <path d={RAIL} fill="none" stroke={NEAR} strokeWidth={2.5} strokeLinecap="round" />
      {LAMPS.map((x, i) => (
        <g key={x}>
          <path d={str`M${x} 92V78`} fill="none" stroke={NEAR} strokeWidth={2.5} />
          <circle cx={x} cy={76} r={3} fill={WARM} className={str`pr-skyline-win pr-skyline-win-${i % 3}`} />
        </g>
      ))}
      {/* the houses */}
      {HOUSES.map((h, hi) => {
        const pane = (h.w - 10) / 3
        return (
          <g key={h.x}>
            <rect x={h.x} y={h.y} width={h.w} height={120 - h.y} fill={NEAR} />
            <rect x={h.x + 2} y={h.y - 3} width={h.w - 4} height={4} fill={NEAR} />
            {/* the shanasheel, its brackets and three lattice panes */}
            <rect x={h.x + 2} y={h.y + 6} width={h.w - 4} height={16} fill={WOOD} />
            <path d={str`M${h.x + 1} ${h.y + 6}H${h.x + h.w - 1}`} fill="none" stroke={NEAR} strokeWidth={2.5} />
            {h.lit.map((on, i) => {
              const x = h.x + 4 + i * (pane + 1)
              return (
                <g key={x}>
                  <path
                    d={str`M${x} ${h.y + 20}V${h.y + 12}Q${x + pane / 2} ${h.y + 7} ${x + pane} ${h.y + 12}V${h.y + 20}Z`}
                    fill={on ? WARM : NEAR}
                    className={on ? str`pr-skyline-win pr-skyline-win-${(hi + i) % 3}` : undefined}
                  />
                  <path d={str`M${x + pane / 2} ${h.y + 9}V${h.y + 20}M${x} ${h.y + 15}H${x + pane}`} fill="none" stroke={WOOD} strokeWidth={1} />
                </g>
              )
            })}
            {/* a window each side of the door below */}
            <rect x={h.x + h.w * 0.16} y={h.y + 28} width={5} height={7} rx={2} fill={WARM} className={str`pr-skyline-win pr-skyline-win-${(hi + 1) % 3}`} />
            <rect x={h.x + h.w * 0.84 - 5} y={h.y + 28} width={5} height={7} rx={2} fill={WARM} className={str`pr-skyline-win pr-skyline-win-${(hi + 2) % 3}`} />
            <path d={str`M${h.x + h.w / 2 - 4} 120V${h.y + 32}Q${h.x + h.w / 2} ${h.y + 26} ${h.x + h.w / 2 + 4} ${h.y + 32}V120Z`} fill={WOOD} />
          </g>
        )
      })}
    </svg>
  )
}
