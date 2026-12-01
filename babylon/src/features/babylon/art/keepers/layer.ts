import { P } from '../palette'
import type { Figure, Tone } from '../tones'

/** One layer of a keeper: a relief figure, with thinner edges for small parts (teeth,
 *  pupils), and `deep` for a darker gold that sets a mane apart from a face. */
export interface Layer extends Figure {
  rim?: number
  edge?: number
  deep?: boolean
}

/** The deeper gold of a mane or a wing's underside. */
export const DEEP_GOLD: Tone = { base: P.goldDeep, lit: P.gold, shade: P.clayDeep, line: P.lapisDeep }
