import { BETWEEN_MS, EXAMINE_MS, EXCHANGE_MS, LOSE_MS, RESPOND_MS, TURN_MS } from '@engine/games/coup/rules'
import type { CoupView } from '@shared/protocol'

/** How long each decision is given, to draw the share of it left. */
export const PHASE_MS: Record<CoupView['phase'], number> = {
  turn: TURN_MS,
  respond: RESPOND_MS,
  blocked: RESPOND_MS,
  lose: LOSE_MS,
  exchange: EXCHANGE_MS,
  examine: EXAMINE_MS,
  between: BETWEEN_MS,
  over: 1,
}
