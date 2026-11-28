import { useEffect, useRef, useState } from 'react'
import { WAIT_MAX_MS, WAIT_MIN_MS } from '@engine/games/reflex'
import { between } from '@shared/random'
import { hiScoresStore } from '@/lib/hi-scores'
import { celebrate, haptic, sound } from '@/lib/miniapp'
import { keepScore, type FriendRow } from '@/lib/scores'
import { SOLO_HI, isOver, newRun, scoreRun, tapLight, type SoloRun, type SoloScore } from '@/lib/solo-run'
import { useSignal } from './use-signal'

/** How long a light's time stays on the pad before the next light arms. */
const TIME_BEAT_MS = 900
/** How long a false start says so before its light comes again. */
const FOUL_BEAT_MS = 1500

export type SoloPhase =
  /** Before the run: the pad is the start key. */
  | { kind: 'ready' }
  /** A light on its way (or lit: `lit` says). A finger down before it is a false start. */
  | { kind: 'armed' }
  /** The light just played, its time on the pad. Taps count for nothing. */
  | { kind: 'time'; ms: number }
  | { kind: 'foul' }
  | { kind: 'done'; score: SoloScore }

/**
 * A run alone: each light a random 1.5–4.5 s after the last (or after the
 * player said ready), timed the room's way, from the frame it lit to the
 * finger's `timeStamp` (`useSignal`). A false start plays its light again.
 * At the end the average is kept (lib/scores.ts) and the friends' board,
 * when there is one, comes in after it.
 */
export function useSoloRun() {
  const [phase, setPhase] = useState<SoloPhase>({ kind: 'ready' })
  const [run, setRun] = useState<SoloRun>(newRun)
  const [goAt, setGoAt] = useState(0)
  const [friends, setFriends] = useState<FriendRow[] | null>(null)
  const timer = useRef(0)
  /** Bumps per run: a board that arrives after the next run began is dropped. */
  const runs = useRef(0)
  const { lit, since } = useSignal(goAt, 0, phase.kind === 'armed')

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
    },
    [],
  )

  // The pad lit: the phone says go as well.
  useEffect(() => {
    if (!lit) return
    haptic('long')
    sound('countdown')
  }, [lit])

  const arm = () => {
    const at = Date.now() + between(WAIT_MIN_MS, WAIT_MAX_MS)
    // Never the same moment twice: the pad lights once per `goAt`.
    setGoAt((prev) => Math.max(prev + 1, at))
    setPhase({ kind: 'armed' })
  }

  /** The fifth light counted: the score is kept at once, even if the player leaves before it shows. */
  const keep = (times: number[]): SoloScore => {
    const score = scoreRun(times, hiScoresStore.get()[SOLO_HI])
    const id = runs.current
    void keepScore(score.average).then((rows) => {
      if (runs.current === id) setFriends(rows)
    })
    return score
  }

  const show = (score: SoloScore) => {
    setPhase({ kind: 'done', score })
    if (score.record && score.previous !== undefined) {
      celebrate({ kind: 'rank', title: 'رقم جديد!', message: `معدّلك ${String(score.average)}ms` })
    }
  }

  /** A run from its first light. */
  const start = () => {
    window.clearTimeout(timer.current)
    runs.current += 1
    setRun(newRun())
    setFriends(null)
    arm()
  }

  /** A finger down on the pad, at `t` (the event's `timeStamp`). */
  const tap = (t: number) => {
    if (phase.kind === 'ready') {
      haptic('select')
      start()
      return
    }
    if (phase.kind !== 'armed') return
    const next = tapLight(run, since(t))
    setRun(next.run)
    if (next.tap.kind === 'foul') {
      haptic('long')
      setPhase({ kind: 'foul' })
      timer.current = window.setTimeout(arm, FOUL_BEAT_MS)
      return
    }
    haptic('short')
    setPhase({ kind: 'time', ms: next.tap.ms })
    const score = isOver(next.run) ? keep(next.run.times) : null
    timer.current = window.setTimeout(() => {
      if (score) show(score)
      else arm()
    }, TIME_BEAT_MS)
  }

  return { phase, run, lit, friends, tap, start }
}
