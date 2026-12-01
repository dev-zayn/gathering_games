import { P } from '../palette'
import type { Tone } from '../tones'
import type { Rarity } from '@shared/run/types'

/** A seal's stone: the cylinder's face, its lit and shade bands, the outline, the
 *  end caps (their face and their band), the drill hole, and the emblem's relief. */
export interface Stone {
  body: string
  lit: string
  shade: string
  line: string
  /** The top end's face, seen from a little above. */
  cap: string
  /** How dark the outline's colour lays over the shade band (the stone's far side). */
  dim: number
  /** Gold-capped (the rare stones): the caps' band tones. */
  band: Tone | null
  relief: Tone
}

/** Each rarity's stone: common pale limestone carved in clay-red, uncommon lapis inlaid
 *  with gold, rare carnelian etched in white and capped with gold. */
export const SEAL_STONE: Record<Rarity, Stone> = {
  common: {
    body: P.tablet,
    lit: P.ivory,
    shade: P.tabletDeep,
    line: P.clayDark,
    cap: P.ivory,
    dim: 0,
    band: null,
    relief: { base: P.clay, lit: P.clayLit, shade: P.clayDeep, line: P.clayDark },
  },
  uncommon: {
    body: P.lapisLit,
    lit: P.glaze,
    shade: P.lapis,
    line: P.lapisDeep,
    cap: P.glaze,
    dim: 0,
    band: null,
    relief: { base: P.gold, lit: P.goldLit, shade: P.goldDeep, line: P.lapisDeep },
  },
  rare: {
    body: P.crimson,
    lit: P.crimsonLit,
    shade: P.crimson,
    line: P.clayDark,
    cap: P.goldLit,
    dim: 0.38,
    band: { base: P.gold, lit: P.goldLit, shade: P.goldDeep, line: P.clayDark },
    relief: { base: P.white, lit: P.white, shade: P.ivoryDeep, line: P.clayDark },
  },
}
