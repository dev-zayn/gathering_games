import type { SalfaEvent } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { drumroll, thump, whoosh } from '@/lib/sound'
import { Finger } from '../../art'
import { BigWord } from '../moments/BigWord'
import { Flyer } from '../moments/Flyer'
import { Spot } from '../moments/Spot'
import { TieClash } from '../moments/TieClash'
import type { Run } from '../run'
import { seatAt, who } from './kit'

type Of<K extends SalfaEvent['k']> = Extract<SalfaEvent, { k: K }>

/** The vote opens: the lamp comes on and the question goes up. */
export async function voteOpenScript(r: Run, e: Of<'voteOpen'>): Promise<void> {
  r.land()
  haptic('medium')
  drumroll(0.5)
  r.show('big', BigWord, e.runoff ? { text: 'تصويت ثاني!', sub: 'بين المتعادلين بس', tone: 'indigo' } : { text: 'منو برا السالفة؟', sub: 'صوّتوا بالسر', tone: 'pome' }, 1500)
  await r.wait(1500)
}

/** A vote cast: who, never whom. */
export function votedScript(r: Run): Promise<void> {
  r.land()
  return Promise.resolve()
}

/** Every vote shown: a drumroll, then a finger flying from each voter to whom they picked. */
export async function tallyScript(r: Run, e: Of<'tally'>): Promise<void> {
  drumroll(1.1)
  r.show('big', BigWord, { text: 'نشوف الأصوات…', tone: 'paper', top: '12%' }, 1100)
  await r.wait(1150)
  const life = e.votes.length * 650 + 900
  e.votes.forEach(([voter, target], i) => {
    r.cue(i * 650, () => {
      whoosh()
      const to = seatAt(target)
      // Fingers pointing at one seat fan out a little, so each one shows.
      const fan = { x: to.x + ((i % 3) - 1) * 10, y: to.y - 14 }
      r.show('world', Flyer, { from: seatAt(voter), to: fan, ms: r.t(520), lift: 40, size: 34, aim: true, children: <Finger className="size-full" /> }, life - i * 650)
      r.cue(520, () => {
        thump()
        haptic('short')
      })
    })
  })
  await r.wait(e.votes.length * 650)
  r.land()
}

/** The most votes shared: the tied bump heads. */
export async function tieScript(r: Run, e: Of<'tie'>): Promise<void> {
  r.show('big', TieClash, { tied: e.among.map((id) => who(r.view, id, r.me)) }, 1900, { skippable: true })
  await r.wait(1900)
  r.land()
}

/** The table's pick under the lamp, or no agreement at all. */
export async function accusedScript(r: Run, e: Of<'accused'>): Promise<void> {
  if (e.who === null) {
    r.show('big', BigWord, { text: 'ما اتفقتوا!', sub: 'ولا واحد جاب أكثر الأصوات', tone: 'paper' }, 1800)
    await r.wait(1800)
    r.land()
    return
  }
  thump()
  haptic('long')
  r.show('world', Spot, { at: seatAt(e.who) }, 1900)
  r.show('big', BigWord, { text: `${who(r.view, e.who, r.me).name}؟`, sub: 'عليه أكثر الأصوات', tone: 'pome', top: '10%' }, 1800)
  await r.wait(900)
  r.land()
  await r.wait(1000)
}
