// The domino's sounds, made on the spot (Web Audio, nothing fetched): the tiles shuffled
// on the stone, a tile set down (a double heavier), a tile slid from the boneyard, a
// knock on the table, the chalk on the slate, the turn's bell, and a little tune at the
// end. Silent until the first touch (browsers allow audio only after a gesture), and
// never a throw: sound is garnish. One switch, `setSoundOn`.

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

/** Bone on stone: one click, `freq` higher for a light touch. */
function click(ctx: AudioContext, at: number, freq: number, peak: number) {
  noise(ctx, at, 'bandpass', freq, 4, peak, 0.03)
  tone(ctx, at, 'triangle', freq / 6, peak * 0.35, 0.05, freq / 9)
}

/** A tile set down on the table: a clack and its little bounce; a double lands heavier. */
export function clack(heavy = false): void {
  play((ctx, at) => {
    click(ctx, at, heavy ? 2300 : 2900, heavy ? 0.3 : 0.24)
    tone(ctx, at, 'sine', heavy ? 140 : 190, heavy ? 0.16 : 0.1, 0.09, heavy ? 90 : 120)
    click(ctx, at + 0.07, heavy ? 2600 : 3300, heavy ? 0.1 : 0.07)
  })
}

/** The tiles washed face down on the stone: many quick clicks. */
export function shuffle(): void {
  play((ctx, at) => {
    for (let i = 0; i < 16; i++) click(ctx, at + i * 0.045 + (i % 3) * 0.012, 2200 + ((i * 337) % 1400), 0.05 + (i % 4) * 0.015)
    noise(ctx, at, 'bandpass', 1800, 0.8, 0.05, 0.75, 3200)
  })
}

/** A tile slid out of the boneyard into a hand. */
export function slide(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 1500, 1.2, 0.09, 0.2, 3400)
    click(ctx, at + 0.17, 3100, 0.07)
  })
}

/** «دق»: two knocks of the knuckles on the table: no tile fits. */
export function knock(): void {
  play((ctx, at) => {
    for (const off of [0, 0.16]) {
      tone(ctx, at + off, 'sine', 120, 0.3, 0.12, 70)
      noise(ctx, at + off, 'lowpass', 700, 1, 0.16, 0.06)
    }
  })
}

/** Chalk on the slate: the score written up. */
export function chalk(): void {
  play((ctx, at) => {
    for (let i = 0; i < 3; i++) noise(ctx, at + i * 0.13, 'bandpass', 4200 + i * 500, 6, 0.06, 0.09, 5200)
  })
}

/** «دورك»: a short bell. */
export function bell(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 988, 0.08, 0.3)
    tone(ctx, at + 0.12, 'sine', 1319, 0.08, 0.4)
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

/** A little tune: a match won, a round won, a loss. */
export function tune(kind: 'win' | 'lose' | 'done'): void {
  play((ctx, at) => {
    for (const [semi, off, length] of TUNES[kind]) {
      tone(ctx, at + off, 'triangle', note(semi), 0.12, length + 0.1)
      tone(ctx, at + off, 'sine', note(semi) * 2, 0.03, length)
    }
  })
}
