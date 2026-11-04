import { GROUP_ORDER, GROUP_TILES, HOTEL_LEVEL, deedAt, mortgageOf, streetAt, unmortgageOf } from '../../../shared/data/board'
import { BANK } from '../../../shared/protocol'
import { groupBuilt, groupMortgaged, hasSet, levelsOf, spendable } from './assets'
import { transfer } from './money'
import { openAuction } from './moves-auction'
import { P, active, isOut, say, type State } from './rules'

// Houses, hotels and mortgages: any moment of the game, on or off one's turn.
// Each move returns an Arabic refusal, or null with the state changed.

/** The level a street may rise to for this owner now, supply aside: the even rule. Null: it may not. */
export function risesTo(s: State, who: string, tile: number): number | null {
  const st = streetAt(tile)
  const t = s.tiles[tile]
  if (!st || t?.owner !== who || t.level >= HOTEL_LEVEL) return null
  if (!hasSet(s, who, st.group) || groupMortgaged(s, st.group)) return null
  if (t.level !== Math.min(...levelsOf(s, st.group))) return null
  return t.level + 1
}

/** The next level's building kind. */
const kindAt = (next: number): 'house' | 'hotel' => (next === HOTEL_LEVEL ? 'hotel' : 'house')

const supplyOf = (s: State, kind: 'house' | 'hotel'): number => (kind === 'house' ? s.houses : s.hotels)

/** Could this player build one of this kind now, and pay for it? */
function canBuildKind(s: State, who: string, kind: 'house' | 'hotel'): boolean {
  for (const g of GROUP_ORDER) {
    if (!hasSet(s, who, g)) continue
    for (const t of GROUP_TILES[g]) {
      const next = risesTo(s, who, t)
      if (next !== null && kindAt(next) === kind && (streetAt(t)?.build ?? 0) <= spendable(s, who)) return true
    }
  }
  return false
}

/** The others who could use the last buildings: when any can, the request goes under the hammer. */
function rivalsFor(s: State, me: string, kind: 'house' | 'hotel'): string[] {
  if (supplyOf(s, kind) > (kind === 'house' ? 3 : 1)) return []
  return active(s).filter((id) => id !== me && canBuildKind(s, id, kind))
}

export function buildError(s: State, me: string, tile: number): string | null {
  if (s.phase !== 'play' || isOut(s, me)) return 'مو هسه'
  const st = streetAt(tile)
  const t = s.tiles[tile]
  if (!st || t?.owner !== me) return 'هذا مو ملكك'
  if (!hasSet(s, me, st.group)) return 'لازم تملك المجموعة كلها'
  if (groupMortgaged(s, st.group)) return 'فك الرهن عن المجموعة أول'
  if (t.level >= HOTEL_LEVEL) return 'بيها فندق، ماكو أكثر'
  const next = risesTo(s, me, tile)
  if (next === null) return 'ابني بالتساوي: البقية أول'
  const kind = kindAt(next)
  if (supplyOf(s, kind) <= 0) return kind === 'house' ? 'البيوت خلصت' : 'الفنادق خلصت'
  if (spendable(s, me) < st.build) return 'ما عندك فلوس كافية'
  if ((s.auction || s.debts.length > 0) && rivalsFor(s, me, kind).length > 0) return 'انتظر: اللي بقى يروح للمزاد بعد ما يخلص الموجود'
  return null
}

/** A street goes up one level; a hotel gives its four houses back. */
export function raiseLevel(s: State, tile: number, why: 'build' | 'auction'): void {
  const t = s.tiles[tile]
  if (!t) return
  const was = t.level
  t.level = was + 1
  if (t.level === HOTEL_LEVEL) {
    s.hotels -= 1
    s.houses += 4
  } else {
    s.houses -= 1
  }
  say(s, { k: 'level', tile, owner: t.owner, level: t.level, was, why })
}

export function build(s: State, me: string, tile: number): string | null {
  const error = buildError(s, me, tile)
  if (error) return error
  const st = streetAt(tile)
  const next = risesTo(s, me, tile)
  if (!st || next === null) return 'مو هسه'
  const kind = kindAt(next)
  const rivals = rivalsFor(s, me, kind)
  if (rivals.length > 0) {
    openAuction(s, { kind, group: st.group }, st.build, s.step === 'auction' ? s.back : s.step, [me, ...rivals])
    return null
  }
  transfer(s, me, BANK, st.build, 'build', tile)
  raiseLevel(s, tile, 'build')
  P(s, me).stats.built += 1
  return null
}

export function sellError(s: State, me: string, tile: number): string | null {
  if (s.phase !== 'play' || isOut(s, me)) return 'مو هسه'
  const st = streetAt(tile)
  const t = s.tiles[tile]
  if (!st || t?.owner !== me) return 'هذا مو ملكك'
  if (t.level <= 0) return 'ماكو بناية تنباع'
  if (t.level !== Math.max(...levelsOf(s, st.group))) return 'بيع بالتساوي: الأعلى أول'
  return null
}

export function sell(s: State, me: string, tile: number): string | null {
  const error = sellError(s, me, tile)
  if (error) return error
  const st = streetAt(tile)
  const t = s.tiles[tile]
  if (!st || !t) return 'هذا مو ملكك'
  const was = t.level
  if (was === HOTEL_LEVEL) {
    // Back to four houses, or to what the supply can give: half paid per level given back.
    const houses = Math.min(4, s.houses)
    s.houses -= houses
    s.hotels += 1
    t.level = houses
  } else {
    s.houses += 1
    t.level = was - 1
  }
  say(s, { k: 'level', tile, owner: me, level: t.level, was, why: 'sell' })
  transfer(s, BANK, me, (st.build / 2) * (was - t.level), 'sell', tile)
  return null
}

export function mortgageError(s: State, me: string, tile: number): string | null {
  if (s.phase !== 'play' || isOut(s, me)) return 'مو هسه'
  const t = s.tiles[tile]
  if (!deedAt(tile) || t?.owner !== me) return 'هذا مو ملكك'
  if (t.mortgaged) return 'مرهون من قبل'
  const st = streetAt(tile)
  if (st && groupBuilt(s, st.group)) return 'بيع البنايات اللي بالمجموعة أول'
  return null
}

export function mortgage(s: State, me: string, tile: number): string | null {
  const error = mortgageError(s, me, tile)
  if (error) return error
  const d = deedAt(tile)
  const t = s.tiles[tile]
  if (!d || !t) return 'هذا مو ملكك'
  t.mortgaged = true
  say(s, { k: 'mortgaged', tile, owner: me, on: true })
  transfer(s, BANK, me, mortgageOf(d), 'mortgage', tile)
  return null
}

export function unmortgageError(s: State, me: string, tile: number): string | null {
  if (s.phase !== 'play' || isOut(s, me)) return 'مو هسه'
  const t = s.tiles[tile]
  const d = deedAt(tile)
  if (!d || t?.owner !== me) return 'هذا مو ملكك'
  if (!t.mortgaged) return 'مو مرهون'
  if (spendable(s, me) < unmortgageOf(d)) return 'ما عندك فلوس كافية'
  return null
}

export function unmortgage(s: State, me: string, tile: number): string | null {
  const error = unmortgageError(s, me, tile)
  if (error) return error
  const d = deedAt(tile)
  const t = s.tiles[tile]
  if (!d || !t) return 'هذا مو ملكك'
  transfer(s, me, BANK, unmortgageOf(d), 'unmortgage', tile)
  t.mortgaged = false
  say(s, { k: 'mortgaged', tile, owner: me, on: false })
  return null
}

/** Deeds just landed in this hand: each whole colour group among them is news, once. */
export function announceSets(s: State, who: string, tiles: readonly number[]): void {
  const groups = new Set(tiles.flatMap((t) => streetAt(t)?.group ?? []))
  for (const group of groups) if (hasSet(s, who, group)) say(s, { k: 'monopoly', who, group })
}
