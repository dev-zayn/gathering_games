import { Vault } from '@/features/monopoly/art/props'
import { BankCounters } from './BankCounters'
import { Mashhoof } from './art/Mashhoof'
import { PalmClump } from './art/PalmClump'
import { PALMS, VAULT } from './lib/center-spots'
import { bbAt } from './lib/css'

/** What stands up from the map: date palms along the water, a boat on it, and the bank with its counters. */
export function CenterStanding() {
  return (
    <>
      {PALMS.map(([x, y, k]) => (
        <div key={String(x * 1000 + y)} className="st-bb st-bb-at" style={bbAt(x, y, k)}>
          <PalmClump className="st-palm" />
        </div>
      ))}
      <div className="st-boat-drift">
        <div className="st-bb">
          <Mashhoof className="st-boat" />
        </div>
      </div>
      <div className="st-bb st-bb-at" style={bbAt(VAULT.x, VAULT.y)}>
        <div data-fx="bank" className="st-vault-spot">
          <Vault className="st-vault" />
        </div>
        <BankCounters />
      </div>
    </>
  )
}
