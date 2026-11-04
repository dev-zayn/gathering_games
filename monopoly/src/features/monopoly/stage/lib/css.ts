import type { CSSProperties } from 'react'

// Numbers into CSS values, for the few runtime styles of the board.

export const px = (n: number): string => `${n.toFixed(2)}px`
export const deg = (n: number): string => `${n.toFixed(3)}deg`

/** A billboard's spot on the board, read by `.st-bb-at`. */
export const bbAt = (x: number, y: number, k = 1): CSSProperties => ({ '--x': px(x), '--y': px(y), '--k': k }) as CSSProperties

export const turned = (rot: number): string => `rotate(${String(rot)}deg)`
