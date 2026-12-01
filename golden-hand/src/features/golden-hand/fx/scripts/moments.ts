import { floorName } from '@shared/run'
import * as sfx from '@/lib/sound'
import { haptic } from '@/lib/miniapp'
import { Banner } from '../moments/Banner'
import type { Run } from '../run'

/** A table won, or the floor's dealer beaten. */
export async function clearedScript(r: Run): Promise<void> {
  const run = r.view.run
  sfx.gong()
  haptic('medium')
  const words = run?.trial === 2 ? { title: 'تغلّبت على الموزّع!', line: floorName(run.floor) } : { title: 'ربحت الطاولة!' }
  r.show('big', Banner, words, 1500, { skippable: true })
  await r.wait(1500)
}

export async function lostScript(r: Run): Promise<void> {
  sfx.thud()
  haptic('long')
  window.setTimeout(() => {
    sfx.riff('lose')
  }, 300)
  r.show('big', Banner, { title: 'انتهت السهرة', line: 'لم تصل إلى الهدف', tone: 'crimson' }, 2300, { skippable: true })
  await r.wait(2300)
}

export async function wonScript(r: Run): Promise<void> {
  sfx.gong()
  haptic('long')
  window.setTimeout(() => {
    sfx.riff('win')
  }, 400)
  r.show('big', Banner, { title: 'وصلت إلى القمة!', line: 'تغلّبت على الطوابق كلها' }, 3000, { skippable: true })
  await r.wait(3000)
}
