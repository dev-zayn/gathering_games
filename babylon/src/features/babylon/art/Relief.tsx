import type { Figure, Tone } from './tones'

/** How far the lit and shade edges reach past a face, and the outline beyond them. */
export interface Edges {
  rim?: number
  edge?: number
  /** The width of the cut and lit lines. */
  cut?: number
}

/** One raised shape: the outline drawn under it, its shade edge to the bottom-right,
 *  its lit edge to the top-left, then its face. Works for any `d`, any size. */
function Raised({ d, tone, rim, edge }: { d: string; tone: Tone; rim: number; edge: number }) {
  return (
    <g>
      <path d={d} fill={tone.line} stroke={tone.line} strokeWidth={2 * (rim + edge)} strokeLinejoin="round" />
      <path d={d} fill={tone.shade} transform={`translate(${String(rim)} ${String(rim)})`} />
      <path d={d} fill={tone.lit} transform={`translate(${String(-rim)} ${String(-rim)})`} />
      <path d={d} fill={tone.base} />
    </g>
  )
}

/** A figure in relief, in one tone: its parts back to front, then its cuts, lights and holes.
 *  Draws into the caller's <svg> (no <svg> of its own). */
export function Relief({ figure, tone, rim = 1.4, edge = 1.6, cut = 1.8 }: { figure: Figure; tone: Tone } & Edges) {
  return (
    <g>
      {figure.parts.map((d) => (
        <Raised key={d} d={d} tone={tone} rim={rim} edge={edge} />
      ))}
      {figure.cuts && (
        <path d={figure.cuts} fill="none" stroke={tone.shade} strokeWidth={cut} strokeLinecap="round" strokeLinejoin="round" />
      )}
      {figure.lights && (
        <path d={figure.lights} fill="none" stroke={tone.lit} strokeWidth={cut} strokeLinecap="round" strokeLinejoin="round" />
      )}
      {figure.holes && <path d={figure.holes} fill={tone.line} />}
    </g>
  )
}
