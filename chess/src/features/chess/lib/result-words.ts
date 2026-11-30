import type { Side } from '@shared/chess/types'
import type { ChessView, OverWhy } from '@shared/protocol'
import { nameOn } from './players'

/** Why it ended, as the table says it. `loser` is the side that lost (the one to move at a mate). */
function whyLine(why: OverWhy, loser: string): string {
  switch (why) {
    case 'mate':
      return `${loser} انكش وما عنده مهرب`
    case 'resign':
      return `${loser} انسحب`
    case 'time':
      return `خلص وقت ${loser}`
    case 'timeMaterial':
      return 'خلص الوقت، بس الثاني ما عنده قطع تكش'
    case 'stalemate':
      return 'پات: الملك مو مكشوش وما عنده نقلة'
    case 'repetition':
      return 'نفس الوضع تكرّر ثلاث مرات'
    case 'fifty':
      return 'خمسين نقلة بلا أكل ولا بيدق'
    case 'material':
      return 'ماكو قطع تكفي حتى أحد يكش'
    case 'agreed':
      return 'تعادل باتفاق الطرفين'
    case 'away':
      return `${loser} طلع من اللعبة`
  }
}

/** The result for this phone: a title in its own words, and why. */
export function resultWords(view: ChessView): { title: string; line: string; banner: string; mine: 'win' | 'lose' | 'draw' | null } {
  const r = view.result
  if (!r) return { title: '', line: '', banner: '', mine: null }
  const loserSide: Side = r.winner === 'w' ? 'b' : 'w'
  const line = whyLine(r.why, nameOn(view, r.winner ? loserSide : view.turn))
  const banner = r.winner === null ? 'تعادل' : r.why === 'mate' ? 'كش ملك!' : r.why === 'time' ? 'خلص الوقت!' : r.why === 'resign' ? 'انسحاب' : 'انتهت'
  const side = view.you
  if (r.winner === null) return { title: 'تعادل', line, banner, mine: side ? 'draw' : null }
  if (side === 'w' || side === 'b') {
    const won = side === r.winner
    return { title: won ? 'فزت!' : 'خسرت', line, banner, mine: won ? 'win' : 'lose' }
  }
  return { title: `${nameOn(view, r.winner)} فاز`, line, banner, mine: null }
}
