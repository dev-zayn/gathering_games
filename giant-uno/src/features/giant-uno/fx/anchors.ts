// Where things sit on the table right now (the deck, the pile, each seat, your
// cards), so a card can fly from one to another. Elements register by key;
// your cards' last places are kept after they leave the hand, for the flight
// from the hand to the pile.

const places = new Map<string, HTMLElement>()
const lastCardRects = new Map<number, DOMRect>()

/** A ref callback registering an element under `key`. */
export const anchor =
  (key: string) =>
  (el: HTMLElement | null): void => {
    if (el) places.set(key, el)
    else places.delete(key)
  }

export const rectOf = (key: string): DOMRect | null => places.get(key)?.getBoundingClientRect() ?? null

/** Your hand's cards measured where they stand now. */
export function keepCardRects(cards: ReadonlyMap<number, HTMLElement>): void {
  for (const [id, el] of cards) lastCardRects.set(id, el.getBoundingClientRect())
}

export const lastCardRect = (id: number): DOMRect | null => lastCardRects.get(id) ?? null
