// The board's remote control. <Stage /> installs the real one when it mounts;
// the director and the screens call `stage.*`, and before it is up (or in a
// test) every call quietly does nothing and resolves at once.

export interface FocusOpts {
  /** 1 = the default close-up. */
  zoom?: number
  ms?: number
  /** Turn the board so this space's side reads upright (default true). */
  turn?: boolean
}

export interface HopOpts {
  /** One hop, in ms (the director divides it when catching up). */
  stepMs: number
  /** Each space the token touches down on; `last` on the final one. */
  onStep?: (tile: number, index: number, last: boolean) => void
}

export interface StageControls {
  /** The whole board, tilted. Resolves when the camera has arrived. */
  overview: (ms?: number) => Promise<void>
  /** Close on a space. */
  focus: (tile: number, opts?: FocusOpts) => Promise<void>
  /** The camera trembles (a stamp, a crash). */
  shake: (hard?: boolean) => void
  /** Walks a player's token `steps` (signed) from `from`, hop by hop, the camera following. */
  hop: (who: string, from: number, steps: number, opts: HopOpts) => Promise<void>
  /** Lifts a token off the board and lands it on `to` in one arc (taken to jail). */
  flyToken: (who: string, to: number, ms: number) => Promise<void>
  /** A space lifts and rings, in `color` (default gold). */
  pulse: (tile: number, color?: string, ms?: number) => void
  /** A space's box on the screen right now (the camera included). */
  tileBox: (tile: number) => DOMRect | null
  /** A token's box on the screen right now. */
  tokenBox: (who: string) => DOMRect | null
  /** Every space of `tiles` glows for `ms` (a whole colour group). */
  glow: (tiles: readonly number[], color: string, ms: number) => void
}

const nothing = (): Promise<void> => Promise.resolve()

const OFF: StageControls = {
  overview: nothing,
  focus: nothing,
  shake: () => undefined,
  hop: nothing,
  flyToken: nothing,
  pulse: () => undefined,
  tileBox: () => null,
  tokenBox: () => null,
  glow: () => undefined,
}

let live: StageControls = OFF

/** Stage only. Call with null when it unmounts. */
export function installStage(controls: StageControls | null): void {
  live = controls ?? OFF
}

export const stage: StageControls = {
  overview: (ms) => live.overview(ms),
  focus: (t, o) => live.focus(t, o),
  shake: (h) => {
    live.shake(h)
  },
  hop: (w, f, s, o) => live.hop(w, f, s, o),
  flyToken: (w, t, ms) => live.flyToken(w, t, ms),
  pulse: (t, c, ms) => {
    live.pulse(t, c, ms)
  },
  tileBox: (t) => live.tileBox(t),
  tokenBox: (w) => live.tokenBox(w),
  glow: (ts, c, ms) => {
    live.glow(ts, c, ms)
  },
}
