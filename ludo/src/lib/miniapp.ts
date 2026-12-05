// The app-level calls the games make outside the room, through گعدة's bridge
// (lib/gathering/bridge.ts). In a plain browser they fall back to the web's own
// APIs, or do nothing.

import { bridgeNow, type Result, type SoundId } from '@/lib/gathering/bridge'

const HAPTICS = { short: 'light', select: 'selection', medium: 'medium', long: 'heavy' } as const
const VIBRATIONS = { short: 15, select: 8, medium: 60, long: 220 } as const

/**
 * A buzz under the thumb — a reveal, a round won, a foul. `select` for a
 * button, `short` for a move, `medium` for a turn, `long` for a moment. Never
 * throws: haptics are garnish.
 */
export function haptic(kind: keyof typeof HAPTICS = 'short'): void {
  try {
    const g = bridgeNow()
    if (g) {
      g.haptic(HAPTICS[kind])
      return
    }
    if (typeof navigator.vibrate === 'function') navigator.vibrate(VIBRATIONS[kind])
  } catch {
    // No haptics on this device.
  }
}

/** One of the app's sounds, which honour the player's own sound switch. */
export function sound(id: SoundId): void {
  bridgeNow()?.playSound(id)
}

/**
 * Every button answers the thumb. A surface tapped against the clock, which
 * answers for itself, carries `data-own-feedback`.
 */
export function wireTapFeedback(): void {
  document.addEventListener(
    'click',
    (e) => {
      const hit = e.target instanceof Element ? e.target.closest('button, [role="button"]') : null
      if (!hit || hit.hasAttribute('disabled') || hit.closest('[data-own-feedback]')) return
      haptic('select')
      sound('tap')
    },
    { capture: true },
  )
}

/** The bar and the status bar in the game's own floor (index.html's theme-color). */
export function wearGameColour(): void {
  const colour = document.querySelector('meta[name="theme-color"]')?.getAttribute('content')
  const g = bridgeNow()
  if (!g || !colour) return
  g.setAppBarColor(colour)
  g.setStatusBarColor(colour)
}

/** The app's bar over the game, or the game's whole screen under its own navigation. */
export function showHostBar(shown: boolean): void {
  bridgeNow()?.setAppBar(shown)
}

/** The words on the app's splash, which stays up until `splashDown`. */
export function splashSays(line: string): void {
  bridgeNow()?.showSplash(line)
}

/** The first screen is honest: the app's splash comes down. */
export function splashDown(): void {
  bridgeNow()?.hideSplash()
}

/** A question in the app's own sheet (a plain browser's confirm otherwise). */
export function ask(opts: { title: string; body?: string; confirmText: string; cancelText: string }): Promise<boolean> {
  const g = bridgeNow()
  if (g) return g.showDialog(opts).catch(() => false)
  return Promise.resolve(window.confirm(opts.title))
}

/** Out of the game from its own navigation: the room stays, and its lobby brings the game back. */
export async function askToLeave(): Promise<void> {
  const leave = await ask({
    title: 'تخرج من اللعبة؟',
    body: 'تبقى الغرفة، ويمكنك العودة إلى اللعبة من صفحة الغرفة.',
    confirmText: 'اخرج',
    cancelText: 'أكمل',
  })
  if (leave) bridgeNow()?.close()
}

/** This phone's result, in the app's celebration: every game ends the same way. */
export function celebrateResults(results: Result[], me: string): void {
  const rankOf = (r: Result) => r.rank ?? 1 + results.filter((o) => o.score > r.score).length
  const mine = results.find((r) => r.player === me)
  // Nothing was played (the host left, or ended it at once): nothing to celebrate.
  if (!mine || results.every((r) => r.score === 0)) return
  const rank = rankOf(mine)
  if (results.length > 1 && results.every((r) => rankOf(r) === rank)) {
    celebrate({ kind: 'draw' })
  } else if (rank === 1) {
    celebrate({ kind: 'win' })
  } else if (results.length === 2) {
    celebrate({ kind: 'lose' })
  } else {
    celebrate({ kind: 'rank', title: `حللت في المركز ${String(rank)}` })
  }
}

/** The app's celebration, for a game played without a room too. */
export function celebrate(opts: { kind: 'win' | 'lose' | 'draw' | 'rank'; title?: string; message?: string }): void {
  void bridgeNow()?.celebrate(opts).catch(() => undefined)
}
