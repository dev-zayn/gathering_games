import type { ReactNode } from 'react'
import type { Point } from './Flyer'

/** Something rising off a seat and fading: «+2», a tick. */
export function FloatAt({ at, children }: { at: Point; children: ReactNode }) {
  return (
    <div className="fixed -translate-1/2" style={{ left: at.x, top: at.y - 20 }}>
      <div className="animate-float-up">{children}</div>
    </div>
  )
}
