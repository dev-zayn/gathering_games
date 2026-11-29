// The front door's little show: a card, how three contestants' votes fell,
// and the crown on the most. The seats are looks from the deck of faces.

export const SHOW_SEATS = [3, 1, 6] as const

export const SHOW_CARDS: readonly { prompt: string; votes: readonly [number, number, number] }[] = [
  { prompt: 'ينام بالعزيمة؟', votes: [1, 4, 0] },
  { prompt: 'يدز ڤويسات طويلة؟', votes: [3, 1, 1] },
  { prompt: 'يطلب من المطعم ويندم؟', votes: [0, 1, 4] },
  { prompt: 'يرقص أول واحد بالعرس؟', votes: [2, 2, 1] },
]
