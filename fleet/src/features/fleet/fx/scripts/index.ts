import { LEVEL_NAMES, UNIT_NAMES } from '@shared/fleet'
import type { FleetEvent } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import * as sfx from '@/lib/sound'
import { Banner } from '../moments/Banner'
import { Boom } from '../moments/Boom'
import { Flight } from '../moments/Flight'
import { Versus } from '../moments/Versus'
import { Word } from '../moments/Word'
import type { Run } from '../run'
import { cellPoint, launchPoint } from '../locate'
import { shownStore } from '../shown-store'

type Of<K extends FleetEvent['k']> = Extract<FleetEvent, { k: K }>
type Script = (r: Run) => Promise<void>

const nameOf = (r: Run, side: 0 | 1): string => {
  const s = r.view.sides[side]
  return s.bot ? LEVEL_NAMES[s.bot] : s.name
}

async function ready(r: Run) {
  const e = r.e as Of<'ready'>
  sfx.radio()
  r.show('world', Word, { text: e.side === r.view.you ? 'أسطولك في مواقعه' : 'الخصم جاهز', tone: 'green' }, 1200)
  await r.wait(450)
}

async function battle(r: Run) {
  const e = r.e as Of<'battle'>
  const you = r.view.you ?? 0
  sfx.horn()
  haptic('medium')
  const first = e.first === r.view.you ? 'أنت تبدأ' : `يبدأ ${nameOf(r, e.first)}`
  r.show('big', Versus, { me: nameOf(r, you) || 'أنت', them: nameOf(r, you === 0 ? 1 : 0), first }, 1800, { skippable: true })
  await r.wait(1700)
}

/** One attack: the missiles fly, each strike lands (a blast or a splash, its mark set), a sinking is announced. */
async function attack(r: Run) {
  const e = r.e as Of<'attack'>
  const o = e.outcome
  const onMe = r.view.you !== null && e.by !== r.view.you
  const grid = onMe ? 'mine' : 'theirs'
  if (o.attack.weapon === 'scan') {
    const p = cellPoint(grid, o.attack.cell)
    sfx.sonar()
    if (p) r.show('world', Boom, { ...p, kind: 'scan' }, 1200)
    await r.wait(900)
    const found = o.scan?.found ?? false
    const text = onMe ? 'الخصم يمسح منطقة' : found ? 'رُصد هدف في المنطقة' : 'المنطقة خالية'
    r.show('world', Word, { text, tone: found && !onMe ? 'cyan' : 'white' }, 1300)
    await r.wait(500)
    return
  }
  const from = o.attack.weapon === 'raid' && o.strikes[0] ? (cellPoint(grid, o.strikes[0].cell) ?? launchPoint(!onMe)) : launchPoint(!onMe)
  const targets = o.attack.weapon === 'raid' ? o.strikes.slice(-1) : o.strikes
  if (!r.skipped) sfx.launch()
  for (const t of targets) {
    const to = cellPoint(grid, t.cell)
    if (to) r.show('world', Flight, { from, to, ms: 420 }, 520)
  }
  await r.wait(440)
  for (const [i, st] of o.strikes.entries()) {
    const p = cellPoint(grid, st.cell)
    if (p) r.show('world', Boom, { ...p, kind: st.hit ? 'hit' : 'miss' }, 800)
    if (!r.skipped) {
      if (st.hit) {
        sfx.boom()
        haptic(onMe ? 'medium' : 'short')
      } else sfx.splash()
    }
    const s = shownStore.get()
    if (onMe) {
      const mine = [...s.mine]
      mine[st.cell] = st.hit ? 'hit' : 'miss'
      shownStore.patch({ mine })
    } else {
      const cells = [...s.theirs.cells]
      cells[st.cell] = st.hit ? 'hit' : 'miss'
      shownStore.patch({ theirs: { ...s.theirs, cells } })
    }
    await r.wait(i < o.strikes.length - 1 ? 200 : 320)
  }
  for (const sunk of o.sunk) {
    if (!r.skipped) sfx.sink()
    haptic('long')
    const name = UNIT_NAMES[sunk.unit]
    r.show('big', Banner, onMe ? { title: `خسرت ${name}`, line: 'أُغرقت إحدى قطعك', tone: 'red' } : { title: `أغرقت ${name}!`, line: 'قطعة من أسطول العدو خرجت من المعركة', tone: 'yellow' }, 1600, { skippable: true })
    await r.wait(1500)
  }
}

async function turn(r: Run) {
  const e = r.e as Of<'turn'>
  if (e.side !== r.view.you) {
    sfx.radio()
    r.show('world', Word, { text: 'دور الخصم', tone: 'red' }, 1000)
  }
  await r.wait(500)
}

async function over(r: Run) {
  const e = r.e as Of<'over'>
  const won = e.winner === r.view.you
  const why =
    e.why === 'fleet' ? (won ? 'أُغرق أسطول العدو كاملًا' : 'أُغرق أسطولك') : e.why === 'resign' ? (won ? 'انسحب الخصم' : 'انسحبت من المعركة') : won ? 'غادر الخصم المعركة' : 'غبت عن المعركة'
  window.setTimeout(() => {
    sfx.bugle(won ? 'win' : 'lose')
  }, 200)
  haptic('long')
  r.show('big', Banner, { title: won ? 'النصر!' : 'الهزيمة', line: why, tone: won ? 'green' : 'red' }, 2700, { skippable: true })
  await r.wait(2600)
}

const SCRIPTS: Record<FleetEvent['k'], Script> = {
  start: (r) => r.wait(300),
  ready,
  battle,
  attack,
  turn,
  over,
}

/** The script that plays an event. */
export const scriptFor = (e: FleetEvent): Script => SCRIPTS[e.k]
