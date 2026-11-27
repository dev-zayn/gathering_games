import { useId, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { INK, P, str } from '../ink'
import { ring } from '../faces/geometry'

const r1 = (v: number) => Math.round(v * 10) / 10

/** A stepped lozenge (the rug's medallion shape), as path data. */
const lozenge = (cx: number, cy: number, w: number, h: number, k: number) => {
  const dx = w / k
  const dy = h / k
  const right: [number, number][] = []
  for (let i = 0; i < k; i++) right.push([cx + (i + 1) * dx, cy - h + i * dy], [cx + (i + 1) * dx, cy - h + (i + 1) * dy])
  for (let i = 0; i < k; i++) right.push([cx + w - i * dx, cy + (i + 1) * dy], [cx + w - (i + 1) * dx, cy + (i + 1) * dy])
  const left = right.slice(0, -1).reverse().map(([x, y]): [number, number] => [2 * cx - x, y])
  return `M${[[cx, cy - h] as [number, number], ...right, ...left].map(([x, y]) => str`${r1(x)} ${r1(y)}`).join('L')}Z`
}

/** An eight-pointed star, as path data. */
const star = (cx: number, cy: number, r: number, inner: number) =>
  `M${Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8 - Math.PI / 2
    const d = i % 2 ? inner : r
    return str`${r1(cx + d * Math.cos(a))} ${r1(cy + d * Math.sin(a))}`
  }).join('L')}Z`

/** A boteh (the paisley drop), its tip curling up and to the right, at (x, y). */
const boteh = (x: number, y: number, flip: 1 | -1) => {
  const p = (u: number, v: number) => str`${r1(x + flip * u)} ${r1(y + v)}`
  return `M${p(0, 9)}C${p(-8, 9)} ${p(-9, -1)} ${p(-4, -5)}C${p(-1, -8)} ${p(4, -8)} ${p(3, -13)}C${p(9, -8)} ${p(9, 3)} ${p(0, 9)}Z`
}

const STRANDS = Array.from({ length: 42 }, (_, i) => 26 + i * 6)
  .map((x) => str`M${x} 33V16M${x} 385V403`)
  .join('')
const FRAME = 'M30 44H270V374H30ZM60 74V344H240V74Z'
const BOTEH = boteh(78, 209, 1) + boteh(222, 209, -1) + boteh(150, 92, 1) + boteh(150, 330, -1)
const PENDANTS = lozenge(150, 113, 10, 12, 2) + lozenge(150, 305, 10, 12, 2)

/** The stage: a red Iraqi rug (زولية) from straight above, portrait. A madder field
 *  with a stepped medallion, an indigo border of stars, cream fringe on the short
 *  ends. viewBox 0 0 300 420; it never moves. */
export function Rug({ className, style }: { className?: string; style?: CSSProperties }) {
  const id = useId()
  const border = `${id}b`
  const field = `${id}f`
  const clip = `${id}c`
  return (
    <svg viewBox="0 0 300 420" className={cn('art', className)} style={style} aria-hidden>
      <defs>
        <pattern id={border} x={30} y={44} width={30} height={30} patternUnits="userSpaceOnUse">
          <rect width={30} height={30} fill={P.indigo} />
          <path d={star(15, 15, 10.4, 5)} fill={P.paper} stroke={P.indigoDeep} strokeWidth={1.2} />
          <path d={ring(15, 15, 3.2)} fill={P.carpet} />
          <path d={ring(0, 0, 3) + ring(30, 0, 3) + ring(0, 30, 3) + ring(30, 30, 3)} fill={P.saffron} />
        </pattern>
        <pattern id={field} x={60} y={74} width={30} height={30} patternUnits="userSpaceOnUse">
          <path d="M15 10L19 15L15 20L11 15Z" fill={P.carpetDeep} />
          <path d={ring(0, 0, 1.6) + ring(30, 0, 1.6) + ring(0, 30, 1.6) + ring(30, 30, 1.6)} fill={P.carpetLit} />
        </pattern>
        <clipPath id={clip}>
          <rect x={60} y={74} width={180} height={270} />
        </clipPath>
      </defs>
      <g {...INK}>
        {/* the fringe, then the rug's hard shadow and its body */}
        <path d={STRANDS} fill="none" strokeWidth={4.4} />
        <path d={STRANDS} fill="none" stroke={P.paper} strokeWidth={2} />
        <rect x={20} y={40} width={260} height={350} rx={8} fill={P.ink} fillOpacity={0.25} stroke="none" />
        <rect x={20} y={34} width={260} height={350} rx={8} fill={P.carpetDeep} strokeWidth={3} />
        {/* the field */}
        <rect x={60} y={74} width={180} height={270} fill={P.carpet} stroke="none" />
        <g clipPath={`url(#${clip})`} stroke={P.paper} strokeWidth={2}>
          <rect x={60} y={74} width={180} height={270} fill={`url(#${field})`} stroke="none" />
          <path
            d={lozenge(60, 74, 52, 62, 5) + lozenge(240, 74, 52, 62, 5) + lozenge(60, 344, 52, 62, 5) + lozenge(240, 344, 52, 62, 5)}
            fill={P.indigo}
          />
          <path
            d={lozenge(60, 74, 26, 32, 3) + lozenge(240, 74, 26, 32, 3) + lozenge(60, 344, 26, 32, 3) + lozenge(240, 344, 26, 32, 3)}
            fill={P.saffron}
            stroke={P.indigoDeep}
          />
        </g>
        <path d={BOTEH} fill={P.saffron} stroke={P.carpetDeep} strokeWidth={2} />
        {/* the medallion and its pendants */}
        <path d="M150 120V298" fill="none" stroke={P.paper} strokeWidth={3} />
        <path d={PENDANTS} fill={P.indigo} stroke={P.paper} strokeWidth={2} />
        <path d={lozenge(150, 209, 62, 84, 7)} fill={P.indigo} stroke={P.paper} strokeWidth={3} />
        <path d={lozenge(150, 209, 44, 62, 6)} fill={P.carpetLit} stroke={P.paper} strokeWidth={2} />
        <path d={lozenge(150, 209, 28, 40, 4)} fill={P.carpetDeep} stroke={P.paper} strokeWidth={2} />
        <path d={star(150, 209, 19, 8.6)} fill={P.saffron} stroke={P.indigoDeep} strokeWidth={2} />
        <path d={ring(150, 209, 6)} fill={P.indigo} stroke={P.paper} strokeWidth={2} />
        {/* the border of stars between two cream guard lines */}
        <path d={FRAME} fill={`url(#${border})`} fillRule="evenodd" stroke="none" />
        <rect x={30} y={44} width={240} height={330} fill="none" stroke={P.paper} strokeWidth={2.6} />
        <rect x={60} y={74} width={180} height={270} fill="none" stroke={P.paper} strokeWidth={2.6} />
        <rect x={25} y={39} width={250} height={340} rx={4} fill="none" stroke={P.saffron} strokeWidth={1.6} strokeDasharray="5 4" />
      </g>
    </svg>
  )
}
