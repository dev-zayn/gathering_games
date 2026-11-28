import { BOARD, GO, GO_PAY, JAIL, SPACES, STATIONS, UTILITIES, deedAt } from '../../../shared/data/board'
import { DECKS, type DeckId } from '../../../shared/data/cards'
import { BANK, POT, type Dice, type Party } from '../../../shared/protocol'
import { randomInt } from '../../../shared/random'
import { buildingsOf, stationRent, streetRent, utilityTimes } from './assets'
import { endTurn } from './flow'
import { charge, transfer } from './money'
import { P, active, say, type State } from './rules'

// A token walking and what the space it stops on does. A card's move resolves
// the new space fully, so this can chain.

export const rollDice = (): Dice => [randomInt(6) + 1, randomInt(6) + 1]

export const sumOf = (d: Dice | null): number => (d ? d[0] + d[1] : 0)

/** Where fines and taxes go: the bank, or the garage's pot by the house rule. */
export const fineTo = (s: State): Party => (s.options.pot ? POT : BANK)

/** Steps along the board. Forward over انطلق pays; landing exactly pays double by the house rule. */
export function walk(s: State, who: string, steps: number, why: 'dice' | 'card'): void {
  const p = P(s, who)
  const from = p.at
  const to = (((from + steps) % SPACES) + SPACES) % SPACES
  p.at = to
  say(s, { k: 'move', who, from, to, steps, why })
  if (steps > 0 && from + steps >= SPACES) transfer(s, BANK, who, to === GO && s.options.goDouble ? GO_PAY * 2 : GO_PAY, 'go')
}

/** Straight to jail: no move, no pay, and the turn ends with it. */
export function sendToJail(s: State, who: string, why: 'tile' | 'card' | 'doubles'): void {
  const p = P(s, who)
  p.at = JAIL
  p.jail = 0
  p.stats.jailed += 1
  s.again = false
  s.streak = 0
  s.jailedNow = true
  say(s, { k: 'jailed', who, why })
}

/** Rent found owing: the owner must ask for it, or by the other option it is due at once. */
function rentOwed(s: State, tile: number, owner: string, payer: string, amount: number, times?: number): void {
  const ask = s.options.rent === 'ask'
  say(s, times === undefined ? { k: 'rentDue', tile, owner, payer, amount, ask } : { k: 'rentDue', tile, owner, payer, amount, ask, times })
  if (ask) s.rents.push({ tile, owner, payer, amount, holdUntil: 0 })
  else charge(s, payer, owner, amount, 'rent', tile)
}

/** Stopped on a deed. `via`: a card sent them to the nearest of its kind, which changes the rent. */
function arriveDeed(s: State, who: string, tile: number, via: 'station' | 'utility' | null): void {
  const t = s.tiles[tile]
  if (!t) {
    s.offer = tile
    s.step = 'decide'
    say(s, { k: 'offerBuy', who, tile })
    return
  }
  if (t.owner === who || t.mortgaged) {
    say(s, { k: 'land', who, tile })
    return
  }
  const kind = BOARD[tile]?.kind
  if (kind === 'station') {
    const rent = stationRent(s, t.owner)
    if (via === 'station') rentOwed(s, tile, t.owner, who, rent * 2, 2)
    else rentOwed(s, tile, t.owner, who, rent)
  } else if (kind === 'utility') {
    if (via === 'utility') {
      // A fresh roll, shown, that the turn's doubles know nothing of.
      const dice = rollDice()
      s.dice = dice
      say(s, { k: 'roll', who, dice, doubles: false, streak: 0, rent: true })
      rentOwed(s, tile, t.owner, who, sumOf(dice) * 10, 10)
    } else {
      const times = utilityTimes(s, t.owner)
      rentOwed(s, tile, t.owner, who, sumOf(s.dice) * times, times)
    }
  } else {
    rentOwed(s, tile, t.owner, who, streetRent(s, tile))
  }
}

function drawCard(s: State, who: string, deckId: DeckId): void {
  const deck = s.decks[deckId]
  const card = deck.shift()
  if (card === undefined) return
  say(s, { k: 'card', who, deck: deckId, card })
  const effect = DECKS[deckId][card]?.effect
  if (effect?.k === 'jailFree') {
    P(s, who).cards.push(deckId)
    say(s, { k: 'jailCard', who, deck: deckId, delta: 1 })
    say(s, { k: 'land', who, tile: P(s, who).at })
    return
  }
  deck.push(card)
  if (!effect) return
  switch (effect.k) {
    case 'advance': {
      const steps = (effect.to - P(s, who).at + SPACES) % SPACES
      walk(s, who, steps, 'card')
      arrive(s, who)
      return
    }
    case 'nearest': {
      const list = effect.kind === 'station' ? STATIONS : UTILITIES
      const at = P(s, who).at
      const to = list.find((t) => t > at) ?? list[0] ?? 0
      walk(s, who, (to - at + SPACES) % SPACES, 'card')
      arriveDeed(s, who, to, effect.kind)
      return
    }
    case 'back':
      walk(s, who, -effect.n, 'card')
      arrive(s, who)
      return
    case 'jail':
      sendToJail(s, who, 'card')
      return
    case 'gain':
      transfer(s, BANK, who, effect.amount, 'card')
      return
    case 'pay':
      charge(s, who, fineTo(s), effect.amount, 'card')
      return
    case 'each':
      for (const other of active(s)) {
        if (other === who) continue
        if (effect.amount > 0) charge(s, other, who, effect.amount, 'card')
        else charge(s, who, other, -effect.amount, 'card')
      }
      return
    case 'repairs': {
      const b = buildingsOf(s, who)
      charge(s, who, fineTo(s), b.houses * effect.house + b.hotels * effect.hotel, 'card')
      return
    }
  }
}

/** The space under the token does what it does. */
export function arrive(s: State, who: string): void {
  const tile = P(s, who).at
  const space = BOARD[tile]
  if (!space) return
  if (deedAt(tile)) {
    arriveDeed(s, who, tile, null)
    return
  }
  switch (space.kind) {
    case 'chance':
    case 'chest':
      drawCard(s, who, space.kind)
      return
    case 'tax':
      charge(s, who, fineTo(s), space.amount ?? 0, 'tax', tile)
      return
    case 'goToJail':
      sendToJail(s, who, 'tile')
      return
    case 'parking':
      if (s.options.pot) transfer(s, POT, who, s.pot, 'pot', tile)
      say(s, { k: 'land', who, tile })
      return
    default:
      say(s, { k: 'land', who, tile })
  }
}

/** The move's whole walk is over: what the turn does next. */
export function landed(s: State): void {
  if (s.jailedNow) {
    s.jailedNow = false
    endTurn(s)
    return
  }
  if (s.step === 'decide') return
  s.step = s.again ? 'roll' : 'after'
}

/** By the dice, to rest, and on with the turn. */
export function walkAndLand(s: State, who: string, steps: number): void {
  walk(s, who, steps, 'dice')
  arrive(s, who)
  landed(s)
}
