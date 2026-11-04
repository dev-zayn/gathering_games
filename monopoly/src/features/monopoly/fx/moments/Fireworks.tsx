import { Firework } from '@/features/monopoly/art/props'
import { place } from '../lib/css'
import { Later } from './Later'

export interface Burst {
  x: number
  y: number
  color: string
  delay: number
  size: number
}

/** Bursts over the table, each going off on its own beat (the art pops by itself when it mounts). */
export function Fireworks({ bursts }: { bursts: readonly Burst[] }) {
  return (
    <>
      {bursts.map((b, i) => (
        <Later key={`b${String(i)}`} ms={b.delay}>
          <div className="absolute start-0 top-0" style={{ transform: place(b.x, b.y) }}>
            <Firework color={b.color} className="live" style={{ width: b.size, height: b.size }} />
          </div>
        </Later>
      ))}
    </>
  )
}
