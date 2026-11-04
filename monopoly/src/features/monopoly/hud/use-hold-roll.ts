import { useEffect, useState, type PointerEvent, type MouseEvent } from 'react'
import { releaseDice, shakeDice } from '@/features/monopoly/fx/dice-store'
import { haptic } from '@/lib/miniapp'

/**
 * The roll in the hand: pressing shakes the dice in the world (the fist's store
 * buzzes as they rattle), letting go throws them. A plain tap is the same, only quicker.
 * The press is captured, so a thumb sliding off the key still throws.
 */
export function useHoldRoll(onRoll: () => void, enabled: boolean) {
  const [held, setHeld] = useState(false)
  // The key goes while held (the clock ran out): the dice don't rattle on alone.
  useEffect(() => releaseDice, [])

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (!enabled) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setHeld(true)
    shakeDice()
  }

  const finish = (roll: boolean) => {
    if (!held) return
    setHeld(false)
    releaseDice()
    if (roll) {
      haptic('medium')
      onRoll()
    }
  }

  return {
    held,
    onPointerDown,
    onPointerUp: () => {
      finish(true)
    },
    onPointerCancel: () => {
      finish(false)
    },
    // A key pressed from a keyboard or a screen reader: no pointer came first.
    onClick: (e: MouseEvent) => {
      if (enabled && e.detail === 0) onRoll()
    },
  }
}
