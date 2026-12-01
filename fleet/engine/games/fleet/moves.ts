import { afloatOf, checkAttack, fleetSunk, learn, parseLayout, resolve } from '../../../shared/fleet'
import type { SideIx } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { refuse, type Result } from '../../engine'
import { AWAY_CLAIM_MS, BOT_ID, armBot, end, isHuman, other, perTurn, say, type FleetState } from './rules'

/** A side's fleet set: it may not move again. Both set, the battle begins. */
export function ready(s: FleetState, side: SideIx, raw: unknown, now: number): Result<FleetState> {
  if (s.phase !== 'setup') return refuse('بدأت المعركة')
  if (s.ready[side]) return refuse('أسطولك جاهز')
  const layout = parseLayout(raw)
  if ('error' in layout) return refuse(layout.error)
  s.layouts[side] = layout
  s.ready[side] = true
  say(s, { k: 'ready', side }, now)
  if (s.ready[0] && s.ready[1]) begin(s, now)
  return s
}

function begin(s: FleetState, now: number): void {
  const first: SideIx =
    s.options.first === 'host' ? 0 : s.options.first === 'guest' ? 1 : randomInt(2) === 0 ? 0 : 1
  s.phase = 'battle'
  s.turn = first
  s.left = perTurn(s)
  s.specialUsed = false
  say(s, { k: 'battle', first }, now)
  if (s.ids[first] === BOT_ID) armBot(s)
}

/** One attack by the side on turn. */
export function attack(s: FleetState, side: SideIx, raw: unknown, now: number): Result<FleetState> {
  if (s.phase !== 'battle') return refuse('لم تبدأ المعركة')
  if (s.turn !== side) return refuse('ليس دورك')
  const foe = other(side)
  const layout = s.layouts[foe]
  const mine = s.layouts[side]
  if (!layout || !mine) return refuse('رتّب أسطولك كاملًا أولًا')
  const checked = checkAttack(raw, {
    mode: s.options.mode,
    struck: s.struck[foe],
    uses: s.uses[side],
    afloat: afloatOf(mine, s.struck[side]),
    specialUsed: s.specialUsed,
  })
  if ('error' in checked) return refuse(checked.error)
  const outcome = resolve(layout, s.struck[foe], checked)
  for (const st of outcome.strikes) s.struck[foe][st.cell] = true
  s.know[side] = learn(s.know[side], outcome)
  if (checked.weapon !== 'shot') {
    s.specialUsed = true
    if (checked.weapon !== 'scan') s.uses[side][checked.weapon] -= 1
  }
  s.attacks[side] += 1
  s.left -= 1
  say(s, { k: 'attack', by: side, outcome, left: s.left }, now)
  if (fleetSunk(layout, s.struck[foe])) {
    end(s, side, 'fleet', now)
    return s
  }
  if (s.left <= 0) {
    s.turn = foe
    s.left = perTurn(s)
    s.specialUsed = false
    say(s, { k: 'turn', side: foe }, now)
  }
  if (s.ids[s.turn] === BOT_ID) armBot(s)
  return s
}

export function resign(s: FleetState, side: SideIx, now: number): Result<FleetState> {
  if (s.phase === 'over') return refuse('انتهت المعركة')
  end(s, other(side), 'resign', now)
  return s
}

/** The other has been gone a minute: this side takes the battle. */
export function claim(s: FleetState, side: SideIx, now: number): Result<FleetState> {
  if (s.phase === 'over') return refuse('انتهت المعركة')
  const them = s.ids[other(side)]
  const since = s.away[them]
  if (!isHuman(them) || since === undefined || now - since < AWAY_CLAIM_MS) return refuse('الخصم ما زال هنا')
  end(s, side, 'away', now)
  return s
}
