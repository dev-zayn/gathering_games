import { BOARD, GROUPS, GROUP_ORDER, GROUP_TILES, STATIONS, STATION_RENT, UTILITIES, UTILITY_TIMES, deedAt, type GroupId, type Space } from '@shared/data/board'
import type { OwnedTile } from '@shared/protocol'

// What a player holds, grouped as the folder shows it, and what a space would
// charge right now. Pure, over `view.tiles`.

export type FolderId = GroupId | 'station' | 'utility'

export interface Folder {
  id: FolderId
  name: string
  color: string
  ink: string
  /** Every space of the set, cheapest first. */
  tiles: readonly number[]
  owned: OwnedTile[]
  /** The whole set in one hand. */
  full: boolean
}

const RAILS: Pick<Folder, 'name' | 'color' | 'ink'> = { name: 'المحطات', color: '#3a3f4d', ink: '#fff4d9' }
const WORKS: Pick<Folder, 'name' | 'color' | 'ink'> = { name: 'الخدمات', color: '#9aa3ad', ink: '#2a1c10' }

const SHELF: readonly (Pick<Folder, 'id' | 'name' | 'color' | 'ink' | 'tiles'>)[] = [
  ...GROUP_ORDER.map((id) => ({ id, ...GROUPS[id], tiles: GROUP_TILES[id] })),
  { id: 'station' as const, ...RAILS, tiles: STATIONS },
  { id: 'utility' as const, ...WORKS, tiles: UTILITIES },
]

/** A deed's set: its colour, or the stations, or the utilities. */
export function folderOfTile(tile: number): Pick<Folder, 'id' | 'name' | 'color' | 'ink' | 'tiles'> | null {
  return SHELF.find((f) => f.tiles.includes(tile)) ?? null
}

export const ownedAt = (tiles: readonly OwnedTile[], tile: number): OwnedTile | null => tiles.find((t) => t.tile === tile) ?? null

export const ownedBy = (tiles: readonly OwnedTile[], who: string): OwnedTile[] => tiles.filter((t) => t.owner === who)

/** The sets `who` holds at least one of, in the board's order. */
export function foldersOf(tiles: readonly OwnedTile[], who: string): Folder[] {
  const mine = ownedBy(tiles, who)
  return SHELF.flatMap((f) => {
    const owned = mine.filter((t) => f.tiles.includes(t.tile))
    return owned.length > 0 ? [{ ...f, owned, full: owned.length === f.tiles.length }] : []
  })
}

/** The line to mark on a deed: a street's buildings, or how many stations or utilities its owner holds. */
export function deedLevel(tiles: readonly OwnedTile[], tile: number): number {
  const own = ownedAt(tiles, tile)
  if (!own) return 0
  if (STATIONS.includes(tile)) return ownedBy(tiles, own.owner).filter((t) => STATIONS.includes(t.tile)).length
  if (UTILITIES.includes(tile)) return ownedBy(tiles, own.owner).filter((t) => UTILITIES.includes(t.tile)).length
  return own.level
}

/** What landing here costs now: a sum, a multiple of the dice, or nothing. */
export type RentNow = { kind: 'amount'; amount: number; note: string } | { kind: 'times'; times: number; note: string } | { kind: 'none'; note: string }

export function rentNow(tiles: readonly OwnedTile[], tile: number): RentNow {
  const space = BOARD[tile]
  const own = ownedAt(tiles, tile)
  if (!space || !own || !deedAt(tile)) return { kind: 'none', note: 'ماكو إيجار' }
  if (own.mortgaged) return { kind: 'none', note: 'مرهونة: ما عليها إيجار' }
  const hand = ownedBy(tiles, own.owner)
  if (space.kind === 'station') {
    const count = hand.filter((t) => STATIONS.includes(t.tile)).length
    return { kind: 'amount', amount: STATION_RENT[count] ?? 0, note: `عنده ${String(count)} من 4 محطات` }
  }
  if (space.kind === 'utility') {
    const count = hand.filter((t) => UTILITIES.includes(t.tile)).length
    return { kind: 'times', times: UTILITY_TIMES[count] ?? 0, note: count === 2 ? 'عنده الخدمتين' : 'عنده خدمة وحدة' }
  }
  if (space.kind !== 'street') return { kind: 'none', note: 'ماكو إيجار' }
  if (own.level >= 5) return { kind: 'amount', amount: space.rent[5], note: 'بيها فندق' }
  if (own.level > 0) return { kind: 'amount', amount: space.rent[own.level as 1 | 2 | 3 | 4], note: `بيها ${String(own.level)} بيوت` }
  const set = GROUP_TILES[space.group]
  const whole = set.every((i) => hand.some((t) => t.tile === i && !t.mortgaged))
  return whole ? { kind: 'amount', amount: space.rent[0] * 2, note: 'المجموعة كاملة: الإيجار ضعف' } : { kind: 'amount', amount: space.rent[0], note: 'أرض فاضية' }
}

/** A special space's job in a line, for a tap on the board. */
export function spaceNote(space: Space): string {
  switch (space.kind) {
    case 'go':
      return 'كل ما تعبر من هنا تستلم راتبك 200.'
    case 'chest':
      return 'اسحب ورقة من الجمعية: يا رزق، يا مصيبة.'
    case 'chance':
      return 'اسحب ورقة بختك: الله كريم.'
    case 'tax':
      return `ادفع ${String(space.amount ?? 0)} للبنك. ماكو مفر.`
    case 'jail':
      return 'إذا جيت زيارة، ما عليك شي. وإذا جابوك، تبقى هنا لحد ما تطلع.'
    case 'parking':
      return 'وگفة ببلاش. ما يصير عليك شي هنا.'
    case 'goToJail':
      return 'روح للتوقيف رأساً، بلا ما تعبر انطلق ولا تستلم 200.'
    default:
      return ''
  }
}
