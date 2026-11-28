import { MIN_MS } from '@engine/games/reflex'

// أسرع إصبع alone: five lights, one after another, each timed on this phone
// from the frame it lit (features/reflex/hooks/use-signal.ts). A finger down
// before a light, or quicker than a human can be after it (`MIN_MS`, the
// room's rule), is a false start: it counts nothing and that light is played
// again. The run's score is the average of the five counted times.

/** Lights in a run. */
export const LIGHTS = 5

/** The «HI» store's key for this phone's best average (the duel's fastest tap is `reflex`). */
export const SOLO_HI = 'reflex.solo'

export interface SoloRun {
  /** Each counted light's time, in order. */
  times: number[]
  /** False starts so far: each played its light again. */
  fouls: number
}

export type SoloTap = { kind: 'time'; ms: number } | { kind: 'foul' }

export interface SoloScore {
  /** The average of the five, in whole milliseconds: the run's score. */
  average: number
  /** The fastest of the five. */
  best: number
  /** This phone's best average before the run, if it had one. */
  previous: number | undefined
  /** The run beat `previous` (or is the first). */
  record: boolean
}

export const newRun = (): SoloRun => ({ times: [], fouls: 0 })

export const isOver = (run: SoloRun): boolean => run.times.length >= LIGHTS

/** The light now played (or, once the run is over, the last), 1 to `LIGHTS`. */
export const lightOf = (run: SoloRun): number => Math.min(run.times.length + 1, LIGHTS)

/**
 * A finger down on the light now played: `ms` from the frame it lit, or
 * null when it had not lit yet. A time counts and the run moves on to the
 * next light; a false start counts nothing, and the same light comes again.
 */
export function tapLight(run: SoloRun, ms: number | null): { run: SoloRun; tap: SoloTap } {
  if (ms === null || ms < MIN_MS) return { run: { ...run, fouls: run.fouls + 1 }, tap: { kind: 'foul' } }
  return { run: { ...run, times: [...run.times, ms].slice(0, LIGHTS) }, tap: { kind: 'time', ms } }
}

/** The mean of the times, in whole milliseconds. */
export function average(times: readonly number[]): number {
  if (times.length === 0) return 0
  return Math.round(times.reduce((sum, ms) => sum + ms, 0) / times.length)
}

/** A run that is over, scored against this phone's best average before it (lower is better). */
export function scoreRun(times: readonly number[], previous: number | undefined): SoloScore {
  const avg = average(times)
  return {
    average: avg,
    best: times.length > 0 ? Math.min(...times) : 0,
    previous,
    record: previous === undefined || avg < previous,
  }
}
