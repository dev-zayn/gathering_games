import type { Side } from '@shared/chess/types'

/** A set's colours. `line` is the outer outline; `rim` is every line inside it:
 *  the seams between turned parts and the carved details (dark on ivory, a light
 *  edge on ebony so a black piece still shows its shape on a walnut square). */
export interface Tone {
  body: string
  shade: string
  light: string
  line: string
  rim: string
  brass: string
  brassShade: string
}

/** The seams' width: a full ink line on ivory, a thin light edge on ebony. */
export const seamOf = (tone: Tone): number => (tone.rim === tone.line ? 3 : 1.6)

export const TONES: Record<Side, Tone> = {
  w: {
    body: '#f6ead0',
    shade: '#d9c39a',
    light: '#fffaf0',
    line: '#24160b',
    rim: '#24160b',
    brass: '#d6a64a',
    brassShade: '#8a6420',
  },
  b: {
    body: '#33241a',
    shade: '#1c130c',
    light: '#5e4532',
    line: '#0e0804',
    rim: '#8a6a4e',
    brass: '#d6a64a',
    brassShade: '#8a6420',
  },
}
