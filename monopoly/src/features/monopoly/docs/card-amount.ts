import { BOARD, GO, GO_PAY } from '@shared/data/board'
import type { CardEffect } from '@shared/data/cards'

export type AmountTone = 'gain' | 'pay' | 'move'

export interface CardAmount {
  tone: AmountTone
  /** The figure, drawn large in its own LTR island. Empty when the words say it all. */
  figure: string
  /** The word beside it. */
  words: string
  coin: boolean
}

/** What a card's foot says: how much, or where to. */
export function cardAmount(effect: CardEffect): CardAmount {
  switch (effect.k) {
    case 'gain':
      return { tone: 'gain', figure: `+${String(effect.amount)}`, words: 'استلم', coin: true }
    case 'pay':
      return { tone: 'pay', figure: `−${String(effect.amount)}`, words: 'ادفع', coin: true }
    case 'each':
      return effect.amount > 0
        ? { tone: 'gain', figure: `+${String(effect.amount)}`, words: 'من كل لاعب', coin: true }
        : { tone: 'pay', figure: `−${String(-effect.amount)}`, words: 'لكل لاعب', coin: true }
    case 'repairs':
      return { tone: 'pay', figure: '', words: `${String(effect.house)} للبيت · ${String(effect.hotel)} للفندق`, coin: true }
    case 'advance':
      return effect.to === GO
        ? { tone: 'gain', figure: `+${String(GO_PAY)}`, words: 'راتب', coin: true }
        : { tone: 'move', figure: '', words: BOARD[effect.to]?.name ?? '', coin: false }
    case 'nearest':
      return { tone: 'move', figure: '', words: effect.kind === 'station' ? 'أقرب محطة' : 'أقرب دائرة', coin: false }
    case 'back':
      return { tone: 'move', figure: String(effect.n), words: 'خطوات ورا', coin: false }
    case 'jail':
      return { tone: 'pay', figure: '', words: 'للتوقيف', coin: false }
    case 'jailFree':
      return { tone: 'gain', figure: '', words: 'احتفظ بيها', coin: false }
  }
}
