import type { MafiaView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Moon } from '../art/Moon'
import { Rain } from '../art/Rain'
import { Skyline } from '../art/Skyline'

/** Whether the city is lit for this phase: the night's moves and the deal are in the dark. */
const isDay = (phase: MafiaView['phase']) => phase === 'dawn' || phase === 'day' || phase === 'verdict' || phase === 'over'

/**
 * The city behind every screen of a round: the night sky with its moon and
 * rain, or a smoky dawn with the sun coming up behind the roofs, fading one
 * into the other as the hour changes. The roofs along the bottom.
 */
export function Scene({ phase }: { phase: MafiaView['phase'] }) {
  const day = isDay(phase)
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={cn('absolute inset-0 dawn-ground transition-opacity duration-1000', day ? 'opacity-100' : 'opacity-0')} />
      {day ? (
        <span className="absolute top-10 -end-6 size-36 animate-fade-in rounded-full bg-radial from-lamp-lit/70 via-lamp/25 to-transparent to-70%" />
      ) : (
        <Moon className="absolute top-14 end-1 size-24 animate-fade-in opacity-60" />
      )}
      <Skyline tone={day ? 'day' : 'night'} className="absolute inset-x-0 bottom-0 h-28 w-full opacity-70" />
      {!day && <Rain className="opacity-70" />}
    </div>
  )
}
