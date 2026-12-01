import { gateName } from '@shared/run'
import * as sfx from '@/lib/sound'
import { haptic } from '@/lib/miniapp'
import { Banner } from '../moments/Banner'
import type { Run } from '../run'

/** A trial beaten: the guards stand aside, or the gate itself opens. */
export async function clearedScript(r: Run): Promise<void> {
  const run = r.view.run
  sfx.gong()
  haptic('medium')
  const words = run?.trial === 2 ? { title: 'انفتحت البوابة!', line: gateName(run.gate) } : { title: 'عبرت الحرس!' }
  r.show('big', Banner, words, 1500, { skippable: true })
  await r.wait(1500)
}

export async function lostScript(r: Run): Promise<void> {
  sfx.thud()
  haptic('long')
  window.setTimeout(() => {
    sfx.oudRiff('lose')
  }, 300)
  r.show('big', Banner, { title: 'سكّروا البوابة', line: 'ما وصلت للهدف', tone: 'crimson' }, 2300, { skippable: true })
  await r.wait(2300)
}

export async function wonScript(r: Run): Promise<void> {
  sfx.gong()
  haptic('long')
  window.setTimeout(() => {
    sfx.oudRiff('win')
  }, 400)
  r.show('big', Banner, { title: 'دخلت بابل!', line: 'انفتحت كل البوابات' }, 3000, { skippable: true })
  await r.wait(3000)
}
