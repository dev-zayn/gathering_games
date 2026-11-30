import type { ReactElement, ReactNode } from 'react'
import { band, crescent, glint, num, type Part } from './lathe'
import { seamOf, type Tone } from './tones'

/** The outer outline: drawn wide behind every part, so it shows only outside. */
const BACK = 4.6
const BRASS_LIGHT = '#f6d68a'

const outlineOf = (p: Part): string => {
  if (p.kind === 'lathe') return band(p.profile, -1, 1)
  if (p.kind === 'ball') return `M${num(p.cx - p.r)} ${num(p.cy)}a${num(p.r)} ${num(p.r)} 0 1 0 ${num(p.r * 2)} 0a${num(p.r)} ${num(p.r)} 0 1 0 ${num(-p.r * 2)} 0Z`
  return p.d
}

function partArt(p: Part, tone: Tone, seam: number): ReactElement {
  const d = outlineOf(p)
  const brass = p.kind !== 'shape' && p.brass === true
  const dark = p.kind === 'shape' && p.dark === true
  const body = brass ? tone.brass : dark ? tone.shade : tone.body
  const shade = brass ? tone.brassShade : tone.shade
  const light = brass ? BRASS_LIGHT : tone.light
  let shadeD: string | undefined
  let lightD: string | undefined
  if (p.kind === 'lathe') {
    shadeD = band(p.profile, 0.38, 1)
    lightD = band(p.profile, -0.8, -0.5)
  } else if (p.kind === 'ball') {
    shadeD = crescent(p.cx, p.cy, p.r, 0.3)
    lightD = glint(p.cx, p.cy, p.r)
  } else {
    shadeD = p.shade
    lightD = p.light
  }
  return (
    <g key={d}>
      <path d={d} fill={body} />
      {shadeD && <path d={shadeD} fill={shade} />}
      {lightD && <path d={lightD} fill={light} />}
      <path d={d} fill="none" stroke={tone.rim} strokeWidth={seam} />
    </g>
  )
}

/** A piece from its parts: the outline behind them all, then each part filled,
 *  shaded from the upper left and seamed, then the carved details on top. */
export function Solid({ tone, parts, children }: { tone: Tone; parts: readonly Part[]; children?: ReactNode }) {
  const seam = seamOf(tone)
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g fill={tone.line} stroke={tone.line} strokeWidth={BACK}>
        {parts.map((p) => {
          const d = outlineOf(p)
          return <path key={d} d={d} />
        })}
      </g>
      {parts.map((p) => partArt(p, tone, seam))}
      {children}
    </g>
  )
}
