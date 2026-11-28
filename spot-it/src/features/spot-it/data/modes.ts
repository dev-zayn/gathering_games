import type { SpotMode } from '@shared/protocol'

// The box's five mini-games, as the lobby lists them and the board heads them.

export interface ModeInfo {
  id: SpotMode
  title: string
  /** What wins, in a few words. */
  goal: string
  how: string
}

const BY_ID: Record<SpotMode, ModeInfo> = {
  tower: {
    id: 'tower',
    title: 'البرج',
    goal: 'اجمع أكثر صواني',
    how: 'لگط الشي اللي بين صينيتك وصينية النص، وصينية النص تنصف فوق برجك. لمن يخلص الكوم، أطول برج يفوز.',
  },
  well: {
    id: 'well',
    title: 'البير',
    goal: 'خلّص صوانيك أول واحد',
    how: 'الكوم كله يتوزع عليكم. لگط الشي اللي بين صينيتك وصينية النص وذب صينيتك بالبير. أول واحد يخلّص صوانيه يفوز.',
  },
  potato: {
    id: 'potato',
    title: 'البطاطا الحارة',
    goal: 'لا تبقى شايل الصواني',
    how: 'صينية لكل واحد. لگط شي بين صينيتك وصينية واحد ثاني وانطيه كل صوانيك. اللي يبقى شايل الكل يخسر الجولة. خمس جولات، والأقل صواني خسرانة يفوز.',
  },
  gift: {
    id: 'gift',
    title: 'الهدية المسمومة',
    goal: 'اهدي غيرك',
    how: 'لگط شي بين صينية النص وصينية واحد ثاني، وصينية النص تروح له. لمن يخلص الكوم، الأقل صواني يفوز.',
  },
  triplet: {
    id: 'triplet',
    title: 'الثلاثي',
    goal: 'ثلاث صواني بنفس الشي',
    how: 'صواني مكشوفة بالنص. لگط شي موجود على ثلاث صواني وهن يصيرن إلك. لمن ما يبقى ثلاثي، الأكثر صواني يفوز.',
  },
}

/** In the lobby's order. */
export const MODES: readonly ModeInfo[] = Object.values(BY_ID)

export const modeOf = (id: SpotMode): ModeInfo => BY_ID[id]

/** What a player's count means in each mini-game, for the standings. */
export const COUNT_WORDS: Record<SpotMode, string> = {
  tower: 'صينية بالبرج',
  well: 'صينية باقية',
  potato: 'صينية خسرانة',
  gift: 'صينية مسمومة',
  triplet: 'صينية',
}
