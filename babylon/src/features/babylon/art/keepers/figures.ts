import type { KeeperId } from '@shared/run/types'
import { ANZU } from './anzu'
import { BULL, DRAGON, LION } from './beasts'
import { ERESHKIGAL } from './ereshkigal'
import { HUMBABA } from './humbaba'
import { LAMASHTU } from './lamashtu'
import type { Layer } from './layer'
import { NERGAL } from './nergal'
import { PAZUZU } from './pazuzu'
import { SCORPION } from './scorpion'

/** Each keeper's relief, back to front. */
export const KEEPER_LAYERS: Record<KeeperId, readonly Layer[]> = {
  lion: [LION],
  dragon: [DRAGON],
  bull: [BULL],
  scorpion: SCORPION,
  humbaba: HUMBABA,
  anzu: ANZU,
  ereshkigal: ERESHKIGAL,
  pazuzu: PAZUZU,
  nergal: NERGAL,
  lamashtu: LAMASHTU,
}
