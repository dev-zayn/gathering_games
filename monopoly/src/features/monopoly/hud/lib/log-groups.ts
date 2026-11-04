import type { Line, MonoEvent } from '@shared/protocol'

// The log as the sheet shows it: a block per turn, newest first, with the lines
// another line already says left out.

export interface LogGroup {
  /** The first line's number: a stable key. */
  n: number
  who: string | null
  round: number
  lines: Line[]
}

/** Said better by the line beside it: a walk ends where `move` said, `bought` names the sum. */
function quiet(e: MonoEvent): boolean {
  if (e.k === 'land' || e.k === 'offerBuy' || e.k === 'rentDue' || e.k === 'bidPass' || e.k === 'jailCard') return true
  return e.k === 'cash' && (e.why === 'buy' || e.why === 'auction' || e.why === 'mortgage' || e.why === 'unmortgage' || e.why === 'build')
}

export function logGroups(log: readonly Line[]): LogGroup[] {
  const groups: LogGroup[] = []
  let open: LogGroup | null = null
  for (const line of log) {
    if (line.e.k === 'turn') {
      open = { n: line.n, who: line.e.who, round: line.e.round, lines: [] }
      groups.push(open)
    } else if (!quiet(line.e)) {
      if (!open) {
        open = { n: line.n, who: null, round: 0, lines: [] }
        groups.push(open)
      }
      open.lines.push(line)
    }
  }
  return groups.filter((g) => g.lines.length > 0 || g.who).reverse()
}
