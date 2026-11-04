import { useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { unproject } from './lib/pose'
import { tileAt } from './lib/spots'
import type { StageEngine } from './lib/stage-engine'

const TAP_SLOP = 10
const TAP_MS = 450

interface Finger {
  x: number
  y: number
}

/** One finger pans and two pinch while the table is idle; a still touch is a tap on a space. */
export function useLookAround(engine: StageEngine, onTile: (tile: number) => void) {
  const fingers = useRef(new Map<number, Finger>())
  const gesture = useRef({ moved: false, at: 0, spread: 0 })

  const spreadOf = () => {
    const [a, b] = [...fingers.current.values()]
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (fingers.current.size === 1) gesture.current = { moved: false, at: e.timeStamp, spread: 0 }
    else {
      gesture.current.moved = true
      gesture.current.spread = spreadOf()
    }
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const f = fingers.current.get(e.pointerId)
    if (!f) return
    const dx = e.clientX - f.x
    const dy = e.clientY - f.y
    const count = fingers.current.size
    if (count === 1 && !gesture.current.moved && Math.hypot(dx, dy) < TAP_SLOP) return
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    gesture.current.moved = true
    if (!engine.idle) return
    if (count === 1) engine.camera.drag(dx, dy)
    else if (count === 2) {
      const next = spreadOf()
      if (gesture.current.spread > 0 && next > 0) engine.camera.pinch(next / gesture.current.spread)
      gesture.current.spread = next
    }
  }

  const onPointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    const had = fingers.current.delete(e.pointerId)
    if (!had || e.type !== 'pointerup' || fingers.current.size > 0) return
    const { moved, at } = gesture.current
    if (moved || e.timeStamp - at > TAP_MS) return
    const cam = engine.camera
    const p = unproject(cam.pose, cam.view, e.clientX, e.clientY)
    const tile = tileAt(p.x, p.y)
    if (tile !== null) onTile(tile)
  }

  return { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd }
}
