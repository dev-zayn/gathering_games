import type { SalfaEvent } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { buzz, crumple, ding, fanfare, istikan, sadTrombone, sting } from '@/lib/sound'
import { BigWord } from '../moments/BigWord'
import { FloatAt } from '../moments/FloatAt'
import { GuessReveal } from '../moments/GuessReveal'
import { Unmask } from '../moments/Unmask'
import type { Run } from '../run'
import { seatAt, who } from './kit'

type Of<K extends SalfaEvent['k']> = Extract<SalfaEvent, { k: K }>

/** The one outside the talk, unmasked for all: the face big, the mask on, the verdict. */
export async function unmaskScript(r: Run, e: Of<'unmask'>): Promise<void> {
  const caught = r.view.caught ?? false
  const wrong = !caught && r.view.accused ? who(r.view, r.view.accused, r.me).name : null
  const them = who(r.view, e.who, r.me)
  sting()
  haptic('long')
  r.show('big', Unmask, { look: them.look, name: them.name, caught, wrong }, 2700, { skippable: true })
  await r.wait(1200)
  r.land()
  if (e.who === r.me) haptic('medium')
  await r.wait(1500)
}

/** The last chance opens. */
export async function guessOpenScript(r: Run, e: Of<'guessOpen'>): Promise<void> {
  r.land()
  r.show('big', BigWord, { text: 'آخر فرصة!', sub: `${who(r.view, e.who, r.me).name} يحزر السالفة`, tone: 'saffron' }, 1250)
  await r.wait(1250)
}

/** The guess turned over: right under paper bits, wrong crumpled, then the word for everyone. */
export async function guessedScript(r: Run, e: Of<'guessed'>): Promise<void> {
  r.show('big', GuessReveal, { name: who(r.view, e.who, r.me).name, pick: e.pick, right: e.right, word: e.word, meaning: e.meaning }, 2950, { skippable: true })
  if (e.right) {
    ding()
    haptic('long')
  } else {
    buzz()
    r.cue(900, crumple)
  }
  await r.wait(1300)
  r.land()
  await r.wait(1600)
}

/** The hand's points rising off the seats, a spoon on a glass for each. */
export async function pointsScript(r: Run, e: Of<'points'>): Promise<void> {
  const won = Object.entries(e.gains).filter(([, g]) => g > 0)
  won.forEach(([id, g], i) => {
    r.cue(i * 160, () => {
      istikan()
      r.show(
        'world',
        FloatAt,
        { at: seatAt(id), children: <span className="rounded-full border-2 border-ink bg-saffron px-2 font-display text-20 text-ink shadow-sticker-sm">{`+${String(g)}`}</span> },
        1300,
      )
    })
  })
  if (won.length === 0) sadTrombone()
  await r.wait(Math.min(900, won.length * 160 + 300))
  r.land()
  await r.wait(700)
}

/** The one outside the talk left: the hand is off. */
export async function voidScript(r: Run, e: Of<'void'>): Promise<void> {
  r.show('big', BigWord, { text: 'الدور ما ينحسب', sub: `${who(r.view, e.who, r.me).name} طلع وهو برا السالفة`, tone: 'paper' }, 1900)
  await r.wait(1000)
  r.land()
  await r.wait(900)
}

/** The last hand played. */
export async function overScript(r: Run): Promise<void> {
  fanfare(true)
  r.show('big', BigWord, { text: 'خلصت اللعبة!', tone: 'saffron' }, 1400)
  await r.wait(1400)
  r.land()
}
