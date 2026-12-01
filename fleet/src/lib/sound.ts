// معركة الأساطيل's sounds, made on the spot (Web Audio, nothing fetched): a radio
// beep, a metal click as a craft is set down, a missile's launch, a hit's blast and a
// miss's splash, a scan's ping, a craft going down, the battle's horn, and a bugle at
// the end. Silent until the first touch (browsers allow audio only after a gesture),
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

/** A radio's two-tone beep: a fleet ready, a turn handed over. */
export function radio(): void {
  play((ctx, at) => {
    tone(ctx, at, 'square', 1240, 0.045, 0.08)
    tone(ctx, at + 0.1, 'square', 1640, 0.045, 0.09)
  })
}

/** A craft set down or turned on the grid: a metal click. */
export function click(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 3400, 2.2, 0.12, 0.02)
    tone(ctx, at, 'triangle', 900, 0.05, 0.04, 600)
  })
}

/** A missile launched: a rising rush. */
export function launch(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 600, 0.8, 0.32, 0.5, 4200)
    tone(ctx, at, 'sawtooth', 180, 0.03, 0.45, 520)
  }, delay)
}

/** A hit: a deep blast and its crackle. */
export function boom(delay = 0): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 90, 0.6, 0.55, 38)
    noise(ctx, at, 'lowpass', 900, 0.7, 0.55, 0.5, 200)
    noise(ctx, at + 0.05, 'highpass', 2400, 0.8, 0.1, 0.25)
  }, delay)
}

/** A miss: a shell into the sea, a column of water falling back. */
export function splash(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 1400, 0.6, 0.28, 0.42, 500)
    for (const [off, f] of [
      [0.08, 520],
      [0.16, 760],
      [0.22, 610],
    ] as const) tone(ctx, at + off, 'sine', f, 0.04, 0.08, f * 1.6)
  }, delay)
}

/** A scan's ping: a clean tone and its echo. */
export function sonar(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 1320, 0.12, 0.9)
    tone(ctx, at + 0.45, 'sine', 1320, 0.04, 0.7)
  })
}

/** A craft going down: a groan of metal and bubbles. */
export function sink(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sawtooth', 110, 0.08, 1.4, 55)
    noise(ctx, at, 'lowpass', 400, 0.8, 0.3, 1.2, 120)
    for (let i = 0; i < 6; i++) tone(ctx, at + 0.3 + i * 0.12, 'sine', 300 + i * 70, 0.03, 0.08, 600 + i * 90)
  })
}

/** The battle joined: a ship's horn, low and long. */
export function horn(): void {
  play((ctx, at) => {
    for (const f of [98, 147, 196]) tone(ctx, at, 'sawtooth', f, 0.05, 1.3)
    noise(ctx, at, 'lowpass', 300, 0.6, 0.06, 1.2)
  })
}

/** «دورك»: a short alert tone. */
export function bell(): void {
  play((ctx, at) => {
    tone(ctx, at, 'square', 988, 0.04, 0.12)
    tone(ctx, at + 0.14, 'square', 1319, 0.04, 0.16)
  })
}

/** Air: something big passing close. */
export function whoosh(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 420, 0.9, 0.5, 0.34, 3400)
  }, delay)
}

/** A deep strike, long and low: the title landing. */
export function gong(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 73, 0.5, 1.8, 60)
    noise(ctx, at, 'lowpass', 500, 0.7, 0.35, 0.4)
  })
}

// ── The bugle ───────────────────────────────────────────────────────────────
// A brass call made of a few harmonics: a rising call to win, a falling one to lose.

function brass(ctx: AudioContext, at: number, freq: number, peak: number, length: number) {
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(900, at)
  filter.frequency.linearRampToValueAtTime(2600, at + 0.06)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(peak, at + 0.04)
  gain.gain.setValueAtTime(peak, at + length * 0.7)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  filter.connect(gain).connect(out(ctx))
  const osc = ctx.createOscillator()
  osc.type = 'sawtooth'
  osc.frequency.value = freq
  osc.connect(filter)
  osc.start(at)
  osc.stop(at + length + 0.05)
}

const G3 = 196
const step = (semi: number) => G3 * 2 ** (semi / 12)

/** [semitones from G3, when (s), length (s)]: a bugle's open notes. */
const CALLS: Readonly<Record<'win' | 'lose', readonly (readonly [number, number, number])[]>> = {
  win: [
    [0, 0, 0.16],
    [5, 0.18, 0.16],
    [9, 0.36, 0.16],
    [12, 0.54, 0.5],
    [9, 1.08, 0.14],
    [12, 1.24, 0.8],
  ],
  lose: [
    [12, 0, 0.4],
    [9, 0.45, 0.4],
    [5, 0.9, 0.4],
    [0, 1.35, 1.0],
  ],
}

/** The bugle at the battle's end: a rising call to win, a falling one to lose. */
export function bugle(kind: 'win' | 'lose'): void {
  play((ctx, at) => {
    for (const [semi, off, length] of CALLS[kind]) brass(ctx, at + off, step(semi), 0.09, length)
  })
}
