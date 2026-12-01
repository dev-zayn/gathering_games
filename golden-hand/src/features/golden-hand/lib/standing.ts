import type { Racer } from '@shared/protocol'
import { floorName, TRIAL_NAMES } from '@shared/run'

/** Where a racer stands, in words. */
export function standing(r: Racer): string {
  if (r.stage === 'won') return 'وصل إلى القمة!'
  const where = `${floorName(r.floor)} · ${r.trial === 2 ? 'الموزّع' : TRIAL_NAMES[r.trial]}`
  return r.stage === 'lost' ? `توقّف عند ${where}` : where
}
