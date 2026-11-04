import { cn } from '@/lib/utils'
import { phaseOf, type Phase } from './lib/daylight'
import { useShown } from './shown-store'

const WASHES: readonly Exclude<Phase, 'day'>[] = ['dawn', 'dusk', 'night']

/** Three huge flat colours over the tiles and under the actors; one or none shows. */
export function DaylightWash() {
  const phase = phaseOf(useShown().round)
  return (
    <>
      {WASHES.map((w) => (
        <div key={w} className={cn('st-wash', `st-wash-${w}`, phase === w && 'st-wash-on')} />
      ))}
    </>
  )
}
