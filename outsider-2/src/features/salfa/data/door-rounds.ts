// The front door's little game: a category, its word, and which of the four
// seats is outside the talk. Words from the built-in lists, short enough for a
// card; the outsider never sits in the same seat twice running.

export interface DoorRound {
  category: string
  word: string
  /** The seat (0–3) holding «؟». */
  out: number
}

export const DOOR_SEATS = [0, 3, 8, 10] as const

export const DOOR_ROUNDS: readonly DoorRound[] = [
  { category: 'أكلات', word: 'دولمة', out: 2 },
  { category: 'مشروبات', word: 'چاي', out: 0 },
  { category: 'مدن العراق', word: 'البصرة', out: 3 },
  { category: 'حيوانات', word: 'زرافة', out: 1 },
  { category: 'مواصلات', word: 'تكتك', out: 2 },
  { category: 'حلويات', word: 'زلابية', out: 0 },
  { category: 'ألعاب', word: 'محيبس', out: 3 },
  { category: 'أماكن', word: 'سينما', out: 1 },
]
