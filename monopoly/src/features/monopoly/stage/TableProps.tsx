import type { CSSProperties } from 'react'
import { Banknote, Coin, TeaTray } from '@/features/monopoly/art/props'

/** Where a thing lies in its group, in world units, turned as it was put down. */
const lie = (x: number, y: number, size: number, turn: number): CSSProperties => ({
  left: x,
  top: y,
  width: size,
  transform: `rotate(${String(turn)}deg)`,
})

/** A small layer of its own on the table, so the empty table between them costs nothing. */
const group = (x: number, y: number, w: number, h: number): CSSProperties => ({
  width: w,
  height: h,
  transform: `translate3d(${String(x)}px, ${String(y)}px, -33.5px)`,
})

const NOTES = [
  { x: 10, y: 30, turn: -14, amount: 500 },
  { x: 42, y: 42, turn: -4, amount: 100 },
  { x: 70, y: 50, turn: 8, amount: 50 },
] as const
const COINS = [
  { x: 330, y: 70, size: 60, turn: 10 },
  { x: 388, y: 30, size: 52, turn: -20 },
  { x: 295, y: 12, size: 44, turn: 30 },
] as const

/** A game on a real table: tea going cold on the tray, the bank's spare notes, a few coins dropped. */
export function TableProps() {
  return (
    <>
      <div className="st-table-group" style={group(50, 1220, 450, 190)} aria-hidden>
        {NOTES.map((n) => (
          <Banknote key={n.amount} amount={n.amount} className="st-table-prop" style={lie(n.x, n.y, 230, n.turn)} />
        ))}
        {COINS.map((c) => (
          <Coin key={`${String(c.x)}-${String(c.y)}`} className="st-table-prop" style={lie(c.x, c.y, c.size, c.turn)} />
        ))}
      </div>
      <div className="st-table-group" style={group(640, 1190, 290, 290)} aria-hidden>
        <TeaTray className="st-table-prop" style={lie(0, 0, 290, -6)} />
      </div>
    </>
  )
}
