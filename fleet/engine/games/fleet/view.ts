import { cellsOfLayout, emptyKnowledge } from '../../../shared/fleet'
import { CELLS, type Known, type Layout, type UnitId } from '../../../shared/fleet/types'
import type { FleetView, SideIx, SideView } from '../../../shared/protocol'
import type { Ctx } from '../../engine'
import { AWAY_CLAIM_MS, BOT_ID, isHuman, other, type FleetState } from './rules'

/** The crafts of a fleet every one of whose cells is struck. */
export function sunkOf(layout: Layout | null, struck: readonly boolean[]): UnitId[] {
  if (!layout) return []
  const byUnit = new Map<UnitId, boolean>()
  for (const [cell, unit] of cellsOfLayout(layout)) byUnit.set(unit, (byUnit.get(unit) ?? true) && struck[cell] === true)
  return [...byUnit].filter(([, down]) => down).map(([unit]) => unit)
}

/** A side's own grid as the other's attacks have left it. */
function mineOf(layout: Layout | null, struck: readonly boolean[], sunk: readonly UnitId[]): Known[] {
  const at = layout ? cellsOfLayout(layout) : new Map<number, UnitId>()
  return Array.from({ length: CELLS }, (_, cell) => {
    if (!struck[cell]) return 'unknown'
    const unit = at.get(cell)
    if (!unit) return 'miss'
    return sunk.includes(unit) ? 'sunk' : 'hit'
  })
}

function sideView(s: FleetState, ctx: Ctx, side: SideIx): SideView {
  const id = s.ids[side]
  return {
    id,
    name: id === BOT_ID ? '' : (s.names[id] ?? ctx.names[id] ?? '؟'),
    connected: id === BOT_ID || ctx.connected.has(id),
    bot: id === BOT_ID ? s.bot : null,
    ready: s.ready[side],
    sunk: sunkOf(s.layouts[side], s.struck[side]),
    uses: { ...s.uses[side] },
    attacks: s.attacks[side],
  }
}

export function viewOf(s: FleetState, ctx: Ctx, viewer: string): FleetView {
  const you: SideIx | null = viewer === s.ids[0] ? 0 : viewer === s.ids[1] ? 1 : null
  const sides: [SideView, SideView] = [sideView(s, ctx, 0), sideView(s, ctx, 1)]
  const foe = you === null ? null : other(you)
  const them = foe === null ? null : s.ids[foe]
  const since = them !== null && isHuman(them) ? s.away[them] : undefined
  const live = s.phase !== 'over'
  return {
    game: 'fleet',
    phase: s.phase,
    options: s.options,
    you,
    sides,
    fleet: you === null ? null : s.layouts[you],
    mine: you === null ? [] : mineOf(s.layouts[you], s.struck[you], sides[you].sunk),
    theirs: you === null ? emptyKnowledge() : s.know[you],
    reveal: s.phase === 'over' && foe !== null ? s.layouts[foe] : null,
    turn: s.phase === 'battle' ? s.turn : null,
    left: s.left,
    specialUsed: s.specialUsed,
    result: s.result,
    can: {
      ready: you !== null && s.phase === 'setup' && !s.ready[you],
      attack: you !== null && s.phase === 'battle' && s.turn === you,
      resign: you !== null && live,
      claim: you !== null && live && since !== undefined && ctx.now - since >= AWAY_CLAIM_MS,
    },
    log: s.log,
    busyUntil: s.busyUntil,
  }
}
