import { P } from '../palette'

const COURSES = [18, 32, 46, 60, 74, 88]

/** The joints between bricks: a course every 14 units, every other one staggered. */
function joints(): string {
  const out: string[] = []
  COURSES.forEach((y, i) => {
    out.push(`M3 ${String(y)}H97`)
    const top = y - 14
    for (let x = i % 2 === 0 ? 20 : 38; x < 97; x += 36) {
      out.push(`M${String(x)} ${String(Math.max(top, 3))}V${String(y)}`)
    }
  })
  out.push('M20 88V97M56 88V97M92 88V97')
  return out.join('')
}

const JOINTS = joints()

/** The keeper's ground: a square of lapis-glazed brick, lit on its top-left edge. */
export function KeeperTile() {
  return (
    <g>
      <rect x={2} y={2} width={96} height={96} rx={9} fill={P.lapis} />
      <path d={JOINTS} fill="none" stroke={P.lapisDeep} strokeOpacity={0.4} strokeWidth={1.1} />
      <path d="M5 54V13Q5 5 13 5H54" fill="none" stroke={P.lapisLit} strokeOpacity={0.6} strokeWidth={1.4} strokeLinecap="round" />
      <path d="M95 46V87Q95 95 87 95H46" fill="none" stroke={P.lapisDeep} strokeOpacity={0.6} strokeWidth={1.6} strokeLinecap="round" />
      <rect x={2} y={2} width={96} height={96} rx={9} fill="none" stroke={P.lapisDeep} strokeWidth={2.6} />
    </g>
  )
}
