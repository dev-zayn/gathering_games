import { THEATRE } from '@shared/timing'
import type { ChessEvent } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { capture, checkBell, clockPress, oudRiff, place, promote, roll, slide, thud, whoosh } from '@/lib/sound'
import { boardEl } from '../../board/geometry'
import { optimistic } from '../../board/optimistic'
import { GLIDE_MS } from '../../board/PieceLayer'
import { playStore } from '../../board/play-store'
import { shownStore } from '../../board/shown-store'
import { nameOn } from '../../lib/players'
import { resultWords } from '../../lib/result-words'
import { Burst } from '../moments/Burst'
import { OverBanner } from '../moments/OverBanner'
import { SquareWord } from '../moments/SquareWord'
import { VersusCard } from '../moments/VersusCard'
import type { Run } from '../run'

type Script = (run: Run) => Promise<void>

const PROMOTED = { q: 'وزير!', r: 'طابية!', b: 'فيل!', n: 'حصان!', p: '', k: '' } as const

/** A word off a square, if the board is on screen. */
function wordAt(run: Run, sq: number, text: string, tone: 'check' | 'brass') {
  const r = boardEl.rectOf(sq)
  if (r) run.show('world', SquareWord, { text, x: r.left, y: r.top, size: r.width, tone }, 1100)
}

function burstAt(run: Run, sq: number, color?: string) {
  const r = boardEl.rectOf(sq)
  if (r) run.show('world', Burst, { x: r.left, y: r.top, size: r.width, ...(color ? { color } : {}) }, 700)
}

const start: Script = async (run) => {
  playStore.reset()
  run.land()
  whoosh()
  run.show('big', VersusCard, { white: nameOn(run.view, 'w'), black: nameOn(run.view, 'b') }, THEATRE.start, { skippable: true })
  await run.wait(THEATRE.start)
}

const move: Script = async (run) => {
  const e = run.e
  if (e.k !== 'move') return
  const mine = optimistic.take(e.uci)
  if (mine) {
    // Already on this phone's board, with its knock: only what follows it.
    optimistic.clearInstant()
    run.land()
  } else {
    playStore.patch({ selected: null, hint: null })
    run.land()
    await run.wait(GLIDE_MS)
    if (e.captured) capture()
    else place(e.piece === 'k' || e.piece === 'q')
    haptic('short')
    if (e.castle) {
      await run.wait(140)
      place()
    }
  }
  if (e.captured) burstAt(run, e.to, '#e9dcc0')
  if (e.promotion) {
    if (!mine) promote()
    burstAt(run, e.to)
    wordAt(run, e.to, PROMOTED[e.promotion], 'brass')
    await run.wait(mine ? 300 : 500)
  }
  if (run.view.clock) clockPress()
  if (e.check && !e.mate) {
    await run.wait(120)
    checkBell()
    haptic('medium')
    // Landed, the shown board knows which king is in check.
    const king = shownStore.get().check
    if (king !== null) wordAt(run, king, 'كش!', 'check')
    await run.wait(THEATRE.check - 120)
  }
}

const offer: Script = async (run) => {
  slide()
  run.land()
  await run.wait(THEATRE.offer)
}

const offerOff: Script = async (run) => {
  run.land()
  await run.wait(THEATRE.offerOff)
}

const undo: Script = async (run) => {
  playStore.reset()
  whoosh()
  run.land()
  await run.wait(THEATRE.undo)
}

const over: Script = async (run) => {
  run.land()
  const words = resultWords(run.view)
  const r = run.view.result
  if (r?.winner) {
    thud()
    window.setTimeout(() => {
      roll()
    }, 260)
  }
  haptic('long')
  window.setTimeout(() => {
    oudRiff(words.mine === 'lose' ? 'lose' : words.mine === 'draw' || !r?.winner ? 'draw' : 'win')
  }, 500)
  run.show('big', OverBanner, { title: words.banner, line: words.line, winner: r?.winner ?? null }, THEATRE.over, { skippable: true })
  await run.wait(THEATRE.over)
}

const SCRIPTS: Record<ChessEvent['k'], Script> = { start, move, offer, offerOff, undo, over }

export const scriptFor = (e: ChessEvent): Script => SCRIPTS[e.k]
