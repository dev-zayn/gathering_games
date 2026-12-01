import { P } from './palette'

/** A raised shape's colours: its face, the lit edge (top-left), the shade edge
 *  (bottom-right) and the outline around it all. */
export interface Tone {
  base: string
  lit: string
  shade: string
  line: string
}

/** A figure in relief: raised parts drawn back to front, each with its outline and
 *  its lit and shade edges; lines cut into it; holes through it (eyes, nostrils). */
export interface Figure {
  parts: readonly string[]
  /** Grooves in the relief, stroked in the shade tone. */
  cuts?: string
  /** Highlights on the relief, stroked in the lit tone. */
  lights?: string
  /** Filled in the outline's colour. */
  holes?: string
}

/** The gate's beasts: yellow-gold glaze raised on lapis brick. */
export const GOLD: Tone = { base: P.gold, lit: P.goldLit, shade: P.goldDeep, line: P.lapisDeep }

/** Fired clay, outlined in its darkest brown. */
export const CLAY: Tone = { base: P.clay, lit: P.clayLit, shade: P.clayDeep, line: P.clayDark }

/** The rosette's white petals. */
export const WHITE: Tone = { base: P.white, lit: P.white, shade: P.ivoryDeep, line: P.lapisDeep }

/** Silver: the money. */
export const SILVER: Tone = { base: P.silver, lit: P.white, shade: P.silverDeep, line: P.ink }
