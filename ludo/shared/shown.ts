// The game as one phone is showing it: the pawns, each seat's last roll, who is on
// turn and at which step, the places. The view is the truth at once; the director
// moves this one event at a time, so a pawn never stands where its hops have not
// yet taken it.

import { PAWNS, type Progress } from './ludo'
import type { LudoEvent, LudoView, Step } from './protocol'

export interface Shown {
  phase: 'play' | 'over'
  pawns: Progress[][]
  /** Each seat's last roll, shown on its plate. */
  dice: (number | null)[]
  turn: number
  step: Step
  places: number[]
  out: boolean[]
}

export const EMPTY: Shown = { phase: 'play', pawns: [], dice: [], turn: -1, step: 'roll', places: [], out: [] }

const yards = (n: number): Progress[][] => Array.from({ length: n }, () => Array<Progress>(PAWNS).fill(-1))

/** The truth: what a view says, with nothing left to play. */
export function shownOf(view: LudoView): Shown {
  return {
    phase: view.phase,
    pawns: view.pawns.map((ps) => [...ps]),
    dice: [...view.dice],
    turn: view.turn,
    step: view.step,
    places: [...view.places],
    out: view.seats.map((s) => s.out),
  }
}

export const sameShown = (a: Shown, b: Shown): boolean => JSON.stringify(a) === JSON.stringify(b)

/** One event lands. */
export function applyEvent(s: Shown, e: LudoEvent): Shown {
  switch (e.k) {
    case 'start':
      return { phase: 'play', pawns: yards(e.n), dice: Array<number | null>(e.n).fill(null), turn: -1, step: 'roll', places: [], out: Array<boolean>(e.n).fill(false) }
    case 'roll': {
      const dice = [...s.dice]
      dice[e.seat] = e.value
      return { ...s, dice, turn: e.seat, step: 'move' }
    }
    case 'move': {
      const pawns = s.pawns.map((ps) => [...ps])
      const mine = pawns[e.seat]
      if (mine) mine[e.move.pawn] = e.move.to
      for (const c of e.move.captured) {
        const theirs = pawns[c.seat]
        if (theirs) theirs[c.pawn] = -1
      }
      return { ...s, pawns, step: 'roll' }
    }
    case 'pass':
      return { ...s, step: 'roll' }
    case 'turn':
      return { ...s, turn: e.seat, step: 'roll' }
    case 'done':
      return s.places.includes(e.seat) ? s : { ...s, places: [...s.places, e.seat] }
    case 'out': {
      const out = [...s.out]
      out[e.seat] = true
      return { ...s, out }
    }
    case 'over':
      return { ...s, phase: 'over', places: [...e.places] }
  }
}
