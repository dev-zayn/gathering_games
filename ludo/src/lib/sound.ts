// لودو's sounds, made on the spot (Web Audio, nothing fetched): the die rattling in a
// hand and knocking on the board, a pawn's hop, a pawn out of its yard, a capture, a pawn
// home, a six's ding, the turn's bell, and a little tune at the end. Silent until the first touch (browsers allow audio only after a gesture),
// and never a throw: sound is garnish. One switch, `setSoundOn`.

import { StorageKeys } from '@/constants/storage'
import { createPersistedStore } from '@/lib/persisted-store'

let audio: AudioContext | null = null
let bus: AudioNode | null = null

const switched = createPersistedStore<boolean>(StorageKeys.sound, true, (v): v is boolean => typeof v === 'boolean')

/** Whether this phone wants the game's sounds. */
export const soundOn = (): boolean => switched.get()

export function setSoundOn(on: boolean): void {
  switched.set(on)
}

function unlock() {
  try {
    audio ??= new AudioContext()
    void audio.resume()
  } catch {
    // No Web Audio here.
  }
}
if (typeof window !== 'undefined') window.addEventListener('pointerdown', unlock, { passive: true })

const ready = (): AudioContext | null => (switched.get() && audio?.state === 'running' ? audio : null)

/** Everything goes through one soft clipper: a stamp on a siren must not crackle. Quiet sounds pass unchanged. */
function out(ctx: AudioContext): AudioNode {
  if (bus) return bus
  const curve = new Float32Array(2049)
  // In from −2 to 2 (the gain halves it): a straight line that bends into the ceiling.
  for (let i = 0; i < curve.length; i++) curve[i] = Math.tanh(((i - 1024) / 1024) * 2)
  const clip = ctx.createWaveShaper()
  clip.curve = curve
  const half = ctx.createGain()
  half.gain.value = 0.5
  half.connect(clip).connect(ctx.destination)
  bus = half
  return half
}

/** Plays a sound, swallowing whatever a browser's audio throws. */
function play(sound: (ctx: AudioContext, at: number) => void, delay = 0): void {
  try {
    const ctx = ready()
    if (ctx) sound(ctx, ctx.currentTime + delay)
  } catch {
    // Garnish.
  }
}

/** A short burst of filtered noise: the body of every knock, swish and cut. */
function noise(ctx: AudioContext, at: number, type: BiquadFilterType, freq: number, q: number, peak: number, length: number, sweep?: number) {
  const frames = Math.max(1, Math.floor(ctx.sampleRate * length))
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 2
  const src = ctx.createBufferSource()
  src.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = type
  filter.frequency.setValueAtTime(freq, at)
  if (sweep) filter.frequency.exponentialRampToValueAtTime(sweep, at + length)
  filter.Q.value = q
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(peak, at)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  src.connect(filter).connect(gain).connect(out(ctx))
  src.start(at)
}

/** One tone with an attack and a fall. */
function tone(ctx: AudioContext, at: number, type: OscillatorType, freq: number, peak: number, length: number, to?: number) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, at)
  if (to) osc.frequency.exponentialRampToValueAtTime(to, at + length)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(peak, at + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(gain).connect(out(ctx))
  osc.start(at)
  osc.stop(at + length + 0.03)
}

/** Wood on wood: one knock, `bright` higher for a small piece. */
function knock(ctx: AudioContext, at: number, freq: number, peak: number) {
  noise(ctx, at, 'bandpass', freq * 4, 3, peak, 0.035)
  tone(ctx, at, 'triangle', freq, peak * 0.5, 0.06, freq * 0.7)
}

/** The die: a shake in the hand, then three knocks as it tumbles to a stop. */
export function rattle(): void {
  play((ctx, at) => {
    for (let i = 0; i < 5; i++) noise(ctx, at + i * 0.05, 'bandpass', 2600 + i * 180, 2.5, 0.09, 0.04)
    for (const [off, peak] of [
      [0.36, 0.22],
      [0.52, 0.15],
      [0.62, 0.09],
    ] as const)
      knock(ctx, at + off, 330, peak)
  })
}

/** A pawn's hop onto the next square. */
export function hop(delay = 0): void {
  play((ctx, at) => {
    knock(ctx, at, 560, 0.1)
  }, delay)
}

/** A pawn out of its yard: a pop and a step down onto the start square. */
export function enter(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 420, 0.14, 0.14, 900)
    knock(ctx, at + 0.16, 420, 0.16)
  })
}

/** A capture: a bonk, and the pawn's slide home. */
export function capture(): void {
  play((ctx, at) => {
    tone(ctx, at, 'square', 220, 0.08, 0.12, 110)
    knock(ctx, at, 200, 0.26)
    noise(ctx, at + 0.12, 'bandpass', 900, 0.9, 0.18, 0.45, 2800)
  })
}

/** A pawn home: a bright chime. */
export function home(): void {
  play((ctx, at) => {
    for (const [i, f] of [784, 988, 1175, 1568].entries()) tone(ctx, at + i * 0.07, 'sine', f, 0.09, 0.45)
  })
}

/** A six: a ding. */
export function six(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 1319, 0.1, 0.5)
    tone(ctx, at, 'sine', 2637, 0.03, 0.3)
  })
}

/** No move: a soft falling note. */
export function shrug(): void {
  play((ctx, at) => {
    tone(ctx, at, 'triangle', 392, 0.08, 0.22, 262)
  })
}

/** «دورك»: a short bell. */
export function bell(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 988, 0.08, 0.3)
    tone(ctx, at + 0.12, 'sine', 1319, 0.08, 0.4)
  })
}

/** The game on: the pawns poured out on the board. */
export function pour(): void {
  play((ctx, at) => {
    for (let i = 0; i < 8; i++) knock(ctx, at + i * 0.045 + (i % 3) * 0.01, 380 + (i % 4) * 60, 0.08)
  })
}

// ── The tune at the end ──────────────────────────────────────────────────────

const C5 = 523.25
const note = (semi: number) => C5 * 2 ** (semi / 12)

/** [semitones from C5, when (s), length (s)]. */
const TUNES: Readonly<Record<'win' | 'lose' | 'done', readonly (readonly [number, number, number])[]>> = {
  win: [
    [0, 0, 0.14],
    [4, 0.14, 0.14],
    [7, 0.28, 0.14],
    [12, 0.42, 0.3],
    [7, 0.74, 0.12],
    [12, 0.88, 0.6],
  ],
  done: [
    [0, 0, 0.12],
    [4, 0.12, 0.12],
    [7, 0.24, 0.4],
  ],
  lose: [
    [7, 0, 0.3],
    [4, 0.32, 0.3],
    [0, 0.64, 0.3],
    [-5, 0.96, 0.7],
  ],
}

/** A little tune: a win, a seat finished, a loss. */
export function tune(kind: 'win' | 'lose' | 'done'): void {
  play((ctx, at) => {
    for (const [semi, off, length] of TUNES[kind]) {
      tone(ctx, at + off, 'triangle', note(semi), 0.12, length + 0.1)
      tone(ctx, at + off, 'sine', note(semi) * 2, 0.03, length)
    }
  })
}
