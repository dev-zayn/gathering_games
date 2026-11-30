// The short famous games the front door plays on its little board, each ending
// in a mate. Moves in UCI, checked by the rules as they are played.

export interface ShowGame {
  name: string
  line: string
  moves: readonly string[]
}

export const SHOW_GAMES: readonly ShowGame[] = [
  {
    name: 'كش الراعي',
    line: 'أربع نقلات والوزير يكش',
    moves: ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6', 'h5f7'],
  },
  {
    name: 'فخ ليگال',
    line: 'ضحّى بالوزير وكش بالحصان',
    moves: ['e2e4', 'e7e5', 'g1f3', 'd7d6', 'f1c4', 'c8g4', 'b1c3', 'g7g6', 'f3e5', 'g4d1', 'c4f7', 'e8e7', 'c3d5'],
  },
  {
    name: 'كش الأحمق',
    line: 'أقصر لعبة بالشطرنج',
    moves: ['f2f3', 'e7e5', 'g2g4', 'd8h4'],
  },
]
