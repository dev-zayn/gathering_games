// The battle as one phone is showing it: the phase, who is on turn, this phone's
// grid with the marks the other's attacks have left, and what it knows of the
// other's grid. The view is the truth at once; the director moves this one event
// at a time, so a mark never lands before its missile has.

import { emptyKnowledge, learn } from './fleet'
import { CELLS, type Known, type Knowledge } from './fleet/types'
import type { FleetEvent, FleetView, SideIx } from './protocol'

export interface Shown {
  phase: 'setup' | 'battle' | 'over'
  ready: [boolean, boolean]
  turn: SideIx | null
  left: number
  mine: Known[]
  theirs: Knowledge
}

export const EMPTY: Shown = {
  phase: 'setup',
  ready: [false, false],
  turn: null,
  left: 0,
  mine: Array<Known>(CELLS).fill('unknown'),
  theirs: emptyKnowledge(),
}

/** The truth: what a view says, with nothing left to play. */
export function shownOf(view: FleetView): Shown {
  return {
    phase: view.phase,
    ready: [view.sides[0].ready, view.sides[1].ready],
    turn: view.turn,
    left: view.left,
    mine: view.mine.length === CELLS ? [...view.mine] : [...EMPTY.mine],
    theirs: view.theirs,
  }
}

export const sameShown = (a: Shown, b: Shown): boolean => JSON.stringify(a) === JSON.stringify(b)

/** One event lands. `you` is this phone's side (null watching), `per` the attacks per turn. */
export function applyEvent(s: Shown, e: FleetEvent, you: SideIx | null, per: number): Shown {
  switch (e.k) {
    case 'start':
      return { ...EMPTY, mine: [...EMPTY.mine] }
    case 'ready': {
      const ready: [boolean, boolean] = [...s.ready]
      ready[e.side] = true
      return { ...s, ready }
    }
    case 'battle':
      return { ...s, phase: 'battle', ready: [true, true], turn: e.first, left: per }
    case 'attack': {
      if (you !== null && e.by === you) return { ...s, theirs: learn(s.theirs, e.outcome), left: e.left }
      const mine = [...s.mine]
      for (const st of e.outcome.strikes) mine[st.cell] = st.hit ? 'hit' : 'miss'
      for (const sunk of e.outcome.sunk) for (const cell of sunk.cells) mine[cell] = 'sunk'
      return { ...s, mine, left: e.left }
    }
    case 'turn':
      return { ...s, turn: e.side, left: per }
    case 'over':
      return { ...s, phase: 'over', turn: null }
  }
}
