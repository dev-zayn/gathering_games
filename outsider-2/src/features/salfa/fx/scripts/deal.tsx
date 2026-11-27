import type { SalfaEvent } from '@shared/protocol'
import { deal } from '@/lib/sound'
import { NoteBack } from '../../art'
import { BigWord } from '../moments/BigWord'
import { Flyer } from '../moments/Flyer'
import type { Run } from '../run'
import { seatAt, trayAt } from './kit'

type Of<K extends SalfaEvent['k']> = Extract<SalfaEvent, { k: K }>

/** A hand dealt: its number and category on the room, then a card flying from the tray to every seat. */
export async function handScript(r: Run, e: Of<'hand'>): Promise<void> {
  r.show('big', BigWord, { text: `الدور ${String(e.hand)}`, sub: e.category, tone: 'saffron' }, 1300)
  // The seats take their places first: the cards need somewhere to fly.
  r.land()
  await r.wait(900)
  const from = trayAt()
  deal(e.ids.length)
  e.ids.forEach((id, i) => {
    r.cue(i * 70, () => {
      r.show('world', Flyer, { from, to: seatAt(id), ms: r.t(520), size: 30, turn: 340, children: <NoteBack className="size-full" /> }, 560)
    })
  })
  await r.wait(e.ids.length * 70 + 560)
}

/** A card looked at: the seat's tick does the talking. */
export function seenScript(r: Run): Promise<void> {
  r.land()
  return Promise.resolve()
}
