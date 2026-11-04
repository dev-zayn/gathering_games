import { tileCenter, WORLD } from '../../stage/geometry'
import { shownStore } from '../../stage/shown-store'
import { stage } from '../../stage/controls'
import type { DeckId } from '@shared/data/cards'
import { BANK, POT, type Party } from '@shared/protocol'
import { GO } from '@shared/data/board'

// Where things are on the screen right now. The board and the HUD draw them; a
// script asks here, and anything missing (no Stage yet, a rail scrolled away)
// falls back to where it would be, so no moment ever throws or flies to (0, 0).

export interface Point {
  x: number
  y: number
}
export interface Box extends Point {
  w: number
  h: number
}

export const screenSize = (): { w: number; h: number } => ({ w: window.innerWidth, h: window.innerHeight })

export const middle = (): Point => {
  const { w, h } = screenSize()
  return { x: w / 2, y: h / 2 }
}

const boxOf = (r: DOMRect): Box => ({ x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height })

/** A `data-fx` element's middle, if it is on the screen now. */
export function fxBox(key: string): Box | null {
  const el = document.querySelector(`[data-fx="${key}"]`)
  if (!el) return null
  const r = el.getBoundingClientRect()
  return r.width + r.height > 0 ? boxOf(r) : null
}

/** A space, even with no board on screen: where the world's square would put it. */
export function tileBox(tile: number): Box {
  const r = stage.tileBox(tile)
  if (r) return boxOf(r)
  const { w, h } = screenSize()
  const side = Math.min(w, h) * 0.92
  const c = tileCenter(tile)
  return { x: w / 2 + (c.x / WORLD - 0.5) * side, y: h / 2 + (c.y / WORLD - 0.5) * side, w: 32, h: 44 }
}

export function tokenBox(who: string): Box {
  const r = stage.tokenBox(who)
  if (r) return boxOf(r)
  return tileBox(shownStore.get().at[who] ?? GO)
}

/** A player's purse in the rail, or the top of the screen. */
export function purseBox(who: string): Box {
  const box = fxBox(`purse:${who}`)
  if (box) return box
  return { x: screenSize().w / 2, y: 40, w: 60, h: 24 }
}

export const bankBox = (): Box => fxBox('bank') ?? { ...middle(), w: 48, h: 48 }

export const deckBox = (deck: DeckId): Box => fxBox(`deck:${deck}`) ?? { x: middle().x + (deck === 'chance' ? 46 : -46), y: middle().y, w: 42, h: 58 }

/** Who money moves between, on the screen. The bank is the deck a card was drawn from. */
export function partyBox(party: Party, deck: DeckId | null): Box {
  if (party === BANK) return deck ? deckBox(deck) : bankBox()
  if (party === POT) return tileBox(20)
  return purseBox(party)
}

/** A quick bump on a purse or the vault: something landed in it. Never throws. */
export function bump(key: string, big = false): void {
  const el = document.querySelector(`[data-fx="${key}"]`)
  const s = big ? 1.3 : 1.18
  el?.animate([{ transform: 'scale(1)' }, { transform: `scale(${String(s)})`, offset: 0.35 }, { transform: 'scale(0.97)', offset: 0.7 }, { transform: 'scale(1)' }], {
    duration: 320,
    easing: 'ease-out',
  })
}
