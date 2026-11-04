import { ROLE_NAMES } from '@shared/data/names'
import type { CoupLine, CoupRole } from '@shared/protocol'
import { blade, boom, clink, fanfare, gasp, stamp, swish, verdict } from '@/lib/sound'

// What each line of the table's talk looks and sounds like when it lands:
// coins and cards flying between the purses, the treasury and the court,
// stamps across the hall, a blade across a seat. Pure planning: the layer
// (FxLayer) reads where things are on screen and plays the plan.

export interface Box {
  x: number
  y: number
  w: number
  h: number
}

export type Fx =
  | { k: 'fly'; what: 'coin' | 'card'; from: Box; to: Box; delay: number }
  | { k: 'float'; at: Box; text: string; gain: boolean; delay: number }
  | { k: 'stamp'; text: string; sub?: string; role: CoupRole | null; tone: 'gold' | 'crimson' | 'role'; delay: number }
  | { k: 'slash'; at: Box; delay: number }
  | { k: 'hurt'; at: Box; delay: number }
  | { k: 'peek'; at: Box; delay: number }
  | { k: 'flash'; tone: 'crimson' | 'gold'; delay: number }

export interface Plan {
  fx: Fx[]
  /** Sounds, by when (ms from the plan's start). */
  sounds: [() => void, number][]
  /** The hall shaking: how hard, and when. */
  quake?: { hard: boolean; at: number }
  /** How long the plan holds the stage before the next line's begins. */
  hold: number
}

/** Where a named thing is on screen: `seat:<id>`, `treasury`, `court`. */
export type Locate = (key: string) => Box | null

const MAX_COINS = 5

/** Coins thrown from one purse (or the treasury) to another, the amount rising off the purse it changed. */
function coins(from: Box | null, to: Box | null, amount: number, delay: number, plan: Plan, gain: boolean): void {
  if (!from || !to) return
  const n = Math.min(MAX_COINS, amount)
  for (let i = 0; i < n; i++) {
    plan.fx.push({ k: 'fly', what: 'coin', from, to, delay: delay + i * 90 })
    plan.sounds.push([() => { clink() }, delay + 600 + i * 90])
  }
  plan.fx.push({ k: 'float', at: gain ? to : from, text: `${gain ? '+' : '−'}${String(amount)}`, gain, delay: gain ? delay + 650 : delay })
}

/** The plan for one line, `me` this phone. */
export function planFor(line: CoupLine, me: string, at: Locate): Plan {
  const e = line.e
  const plan: Plan = { fx: [], sounds: [], hold: 350 }
  const seat = (id: string) => at(`seat:${id}`)
  const purse = (id: string) => at(`purse:${id}`) ?? seat(id)
  switch (e.k) {
    case 'deal': {
      const court = at('court')
      let i = 0
      for (const key of document.querySelectorAll<HTMLElement>('[data-fx^="seat:"]')) {
        const to = at(key.dataset.fx ?? '')
        if (!court || !to) continue
        for (let c = 0; c < 2; c++) {
          plan.fx.push({ k: 'fly', what: 'card', from: court, to, delay: i * 110 })
          plan.sounds.push([() => { swish() }, i * 110])
          i++
        }
      }
      plan.hold = 400 + i * 110
      return plan
    }
    case 'declare': {
      if (e.action === 'coup') {
        plan.fx.push({ k: 'flash', tone: 'crimson', delay: 0 })
        plan.fx.push({ k: 'stamp', text: 'انقلاب!', role: null, tone: 'crimson', delay: 0 })
        plan.sounds.push([boom, 0])
        plan.quake = { hard: true, at: 420 }
      } else if (e.role) {
        plan.fx.push({ k: 'stamp', text: `أنا ${ROLE_NAMES[e.role]}`, role: e.role, tone: 'role', delay: 0 })
        plan.sounds.push([() => { stamp() }, 160])
      }
      if (e.paid > 0) coins(purse(e.by), at('treasury'), e.paid, 200, plan, false)
      plan.hold = e.role || e.action === 'coup' ? 900 : 400
      return plan
    }
    case 'coins':
      coins(e.from ? purse(e.from) : at('treasury'), purse(e.to), e.amount, 0, plan, true)
      plan.hold = 700
      return plan
    case 'refund':
      coins(at('treasury'), purse(e.to), e.amount, 0, plan, true)
      plan.hold = 600
      return plan
    case 'challenge':
      plan.fx.push({ k: 'stamp', text: 'ما أصدّگ!', role: null, tone: 'crimson', delay: 0 })
      plan.sounds.push([gasp, 0])
      plan.quake = { hard: false, at: 180 }
      plan.fx.push(
        e.truthful
          ? { k: 'stamp', text: 'صادق!', sub: `عنده ${ROLE_NAMES[e.role]}`, role: e.role, tone: 'gold', delay: 1100 }
          : { k: 'stamp', text: 'كذّاب!', sub: `ما عنده ${ROLE_NAMES[e.role]}`, role: null, tone: 'crimson', delay: 1100 },
      )
      plan.sounds.push([() => { verdict(e.truthful) }, 1150])
      plan.hold = 2100
      return plan
    case 'block':
      plan.fx.push({ k: 'stamp', text: 'أصدّه!', sub: `أنا ${ROLE_NAMES[e.role]}`, role: e.role, tone: 'role', delay: 0 })
      plan.sounds.push([() => { stamp() }, 160])
      plan.hold = 900
      return plan
    case 'stopped':
      plan.fx.push({ k: 'stamp', text: 'انصدّ!', role: null, tone: 'gold', delay: 0 })
      plan.sounds.push([() => { stamp() }, 160])
      plan.hold = 800
      return plan
    case 'lose': {
      const where = seat(e.who)
      if (!where) return plan
      if (e.why === 'assassinate') {
        plan.fx.push({ k: 'slash', at: where, delay: 0 })
        plan.sounds.push([blade, 0])
      }
      plan.fx.push({ k: 'hurt', at: where, delay: e.why === 'assassinate' ? 250 : 0 })
      plan.sounds.push([() => { swish() }, 300])
      if (e.who === me) plan.quake = { hard: false, at: 0 }
      plan.hold = 750
      return plan
    }
    case 'out':
      plan.sounds.push([() => { stamp() }, 0])
      plan.hold = 500
      return plan
    case 'exchange': {
      const court = at('court')
      const by = seat(e.by)
      if (court && by) {
        for (let i = 0; i < e.drew; i++) {
          plan.fx.push({ k: 'fly', what: 'card', from: court, to: by, delay: i * 120 })
          plan.fx.push({ k: 'fly', what: 'card', from: by, to: court, delay: 650 + i * 120 })
          plan.sounds.push([() => { swish() }, i * 120], [() => { swish() }, 650 + i * 120])
        }
      }
      plan.hold = 1100
      return plan
    }
    case 'examine': {
      const of = seat(e.of)
      if (of) plan.fx.push({ k: 'peek', at: of, delay: 0 })
      plan.sounds.push([() => { swish() }, 0])
      plan.hold = 700
      return plan
    }
    case 'win':
      plan.fx.push({ k: 'flash', tone: 'gold', delay: 0 })
      plan.sounds.push([fanfare, 0])
      plan.hold = 600
      return plan
    case 'timeout':
      return plan
  }
}
