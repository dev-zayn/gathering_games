import { useRef, useState } from 'react'
import { COUNTDOWN_MS } from '@engine/games/spot-it/rules'
import { newSprint, recordRun, tapSprint, timeOf, type Sprint } from '@engine/games/spot-it/sprint'
import { celebrate, haptic } from '@/lib/miniapp'
import { seconds } from '../lib/format'
import { sendSprint, type BoardRow } from '../lib/sprint-board'
import { sprintBest } from '../sprint-store'

export interface SprintEnd {
  time: number
  /** The phone's best before this run; null on its first. */
  previous: number | null
  newBest: boolean
  misses: number
}

/** A fresh deal, face down through the countdown. */
const fresh = () => newSprint(Date.now() + COUNTDOWN_MS)

/**
 * One ضد الساعة run on this phone: the taps, read on `pointerdown` against
 * the phone's own clock, a miss shaking its card; at the twentieth card the
 * phone's best, then the platform's board when the app has one (never
 * waited on). «مرة ثانية» deals a fresh shuffle.
 */
export function useSprint() {
  const [run, setRun] = useState(fresh)
  // The run the next tap meets, even before React has drawn the last one:
  // set by the taps, the drawn run until the first.
  const live = useRef<Sprint | null>(null)
  const [shake, setShake] = useState<{ card: number; n: number }>({ card: -1, n: 0 })
  const [end, setEnd] = useState<SprintEnd | null>(null)
  const [friends, setFriends] = useState<BoardRow[] | null>(null)

  const finish = (done: Sprint) => {
    const time = timeOf(done) ?? 0
    const before = sprintBest.get()
    const { best, newBest } = recordRun(before, time)
    sprintBest.set(best)
    setEnd({ time, previous: before.best, newBest, misses: done.misses })
    haptic('medium')
    // A record beaten, not the first run's time.
    if (newBest && before.best !== null) celebrate({ kind: 'win', title: 'رقم جديد!', message: `${seconds(time)} ثانية` })
    void sendSprint(time).then((rows) => {
      // Only for the run still on the screen.
      if (rows && live.current === done) setFriends(rows)
    })
  }

  /** A tap on `symbol`, on `card` (the hand's or the pile's). */
  const spot = (card: number, symbol: number) => {
    const { run: next, outcome } = tapSprint(live.current ?? run, symbol, Date.now())
    if (outcome === 'ignored') return
    live.current = next
    setRun(next)
    if (outcome === 'missed') {
      haptic('long')
      setShake((s) => ({ card, n: s.n + 1 }))
      return
    }
    haptic('short')
    if (next.doneAt !== null) finish(next)
  }

  const again = () => {
    const next = fresh()
    live.current = next
    setRun(next)
    setShake({ card: -1, n: 0 })
    setEnd(null)
    setFriends(null)
  }

  /** The shake count for one card: bumps only for misses on it. */
  const shakeOf = (card: number | null) => (card !== null && shake.card === card ? shake.n : 0)

  return { run, end, friends, spot, again, shakeOf }
}
