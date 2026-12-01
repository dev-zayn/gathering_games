import { INK, type Pt } from '../kit'
import { P } from '../palette'
import type { Tone } from './tones'

/** What a part is made of: the hull's paint, a raised pale part, gun metal, glass,
 *  a stencil marking, a hole (a funnel's mouth, a hatch), or only a line (a seam). */
export type Stuff = 'paint' | 'pale' | 'dark' | 'glass' | 'mark' | 'hole' | 'line'

/** One part of a craft: its outline, the shaded and lit areas inside it, its stuff,
 *  and its ink line's width (0 for none). */
export interface Part {
  d: string
  shade?: string
  light?: string
  stuff?: Stuff
  w?: number
  opacity?: number
}

function paints(stuff: Stuff, t: Tone): [string, string, string] {
  switch (stuff) {
    case 'paint':
      return [t.body, t.shade, t.light]
    case 'pale':
      return [t.pale, t.body, t.shine]
    case 'dark':
      return [t.dark, t.deep, t.shade]
    case 'glass':
      return [t.glass, P.ink, t.glint]
    case 'mark':
      return [t.mark, t.mark, t.mark]
    case 'hole':
      return [P.ink, P.ink, t.shade]
    case 'line':
      return ['none', 'none', 'none']
  }
}

/** A part's key: its stuff and outline (the same outline may come twice, filled and lined). */
const keyOf = (p: Part): string => `${p.stuff ?? 'paint'}:${p.d}`

/** A craft from its parts, back to front: a soft shadow cast by them all (`shadow`
 *  is its offset, further for a plane in the air), then each part filled, shaded on
 *  its lower side, lit along its upper edge and inked. */
export function Solid({ parts, tone, shadow }: { parts: readonly Part[]; tone: Tone; shadow: Pt }) {
  return (
    <g fillRule="evenodd" {...INK} stroke={tone.line}>
      <g transform={`translate(${String(shadow[0])} ${String(shadow[1])})`} fill={P.ink} stroke="none" opacity={0.42}>
        {parts.map((p) => (p.stuff === 'line' || p.stuff === 'mark' ? null : <path key={keyOf(p)} d={p.d} />))}
      </g>
      {parts.map((p) => {
        const stuff = p.stuff ?? 'paint'
        const [fill, shade, light] = paints(stuff, tone)
        if (stuff === 'line') return <path key={keyOf(p)} d={p.d} fill="none" strokeWidth={p.w ?? 2} opacity={p.opacity} />
        return (
          <g key={keyOf(p)} opacity={p.opacity}>
            <path d={p.d} fill={fill} stroke="none" />
            {p.shade && <path d={p.shade} fill={shade} stroke="none" />}
            {p.light && <path d={p.light} fill={light} stroke="none" />}
            {(p.w ?? (stuff === 'mark' ? 0 : 3.5)) > 0 && <path d={p.d} fill="none" strokeWidth={p.w ?? 3.5} />}
          </g>
        )
      })}
    </g>
  )
}
