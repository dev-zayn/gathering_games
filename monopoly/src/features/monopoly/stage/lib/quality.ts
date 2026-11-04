import { StorageKeys } from '@/constants/storage'

// The full show on a phone that can carry it, the lite one on a phone that can't.
// It watches its own frames while the board is up: three windows in a row under
// about 28 frames a second, and it drops to lite for good, this game and the next.
// Never back up by itself: a game that changes its mind every minute is worse.

const WINDOW_MS = 2000
const SLOW_FRAME_MS = 36
const SLOW_WINDOWS = 3
/** A longer gap is the phone asleep or the page hidden, not a slow frame. */
const GAP_MS = 500

const LITE_CLASS = 'tabu-lite'

function stored(): boolean {
  try {
    return localStorage.getItem(StorageKeys.lite) === '1'
  } catch {
    return false
  }
}

let lite = stored()

const wear = () => {
  document.documentElement.classList.toggle(LITE_CLASS, lite)
}

export const isLite = (): boolean => lite

function goLite() {
  lite = true
  wear()
  try {
    localStorage.setItem(StorageKeys.lite, '1')
  } catch {
    // No storage: lite for this page only.
  }
}

/** Watches the frames while the board is up; `changed` once if it drops to lite. Returns the stop. */
export function watchQuality(changed: () => void): () => void {
  wear()
  if (lite) return () => undefined
  let raf = 0
  let last = performance.now()
  let spent = 0
  let frames = 0
  let slow = 0
  const tick = (now: number) => {
    const dt = now - last
    last = now
    if (dt < GAP_MS && !document.hidden) {
      spent += dt
      frames += 1
    }
    if (spent >= WINDOW_MS) {
      slow = spent / frames > SLOW_FRAME_MS ? slow + 1 : 0
      spent = 0
      frames = 0
      if (slow >= SLOW_WINDOWS) {
        goLite()
        changed()
        return
      }
    }
    raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
  return () => {
    cancelAnimationFrame(raf)
  }
}
