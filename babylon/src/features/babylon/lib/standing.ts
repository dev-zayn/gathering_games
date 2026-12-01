import type { Racer } from '@shared/protocol'
import { gateName, TRIAL_NAMES } from '@shared/run'

/** Where a racer stands, in words. */
export function standing(r: Racer): string {
  if (r.stage === 'won') return 'دخل بابل!'
  const where = `${gateName(r.gate)} · ${r.trial === 2 ? 'الحارس' : TRIAL_NAMES[r.trial]}`
  return r.stage === 'lost' ? `وقف عند ${where}` : where
}
