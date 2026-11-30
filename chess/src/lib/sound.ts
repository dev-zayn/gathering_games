// كش ملك's sounds, made on the spot (Web Audio, nothing fetched): a turned wooden
// piece set down on the board, one knocked off it, the felt sliding, a brass
// bell for a check, the chess clock's button and its last-seconds tick, and an
// oud plucked in a maqam for the end. Silent until the first touch (browsers
// allow audio only after a gesture), and never a throw: sound is garnish. One
// switch, `setSoundOn`.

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

/** A turned wooden piece set down on the board: a hollow knock, a little lower for a heavy piece. */
export function place(heavy = false): void {
  play((ctx, at) => {
    const pitch = (heavy ? 0.82 : 1) * (1 + (Math.random() - 0.5) * 0.06)
    tone(ctx, at, 'triangle', 720 * pitch, 0.22, 0.07, 330 * pitch)
    tone(ctx, at, 'sine', 210 * pitch, 0.18, 0.11, 120)
    noise(ctx, at, 'bandpass', 2100 * pitch, 1.6, 0.2, 0.03)
  })
}

/** A piece taken: the mover knocks the other off, then is set down. */
export function capture(): void {
  play((ctx, at) => {
    tone(ctx, at, 'triangle', 980, 0.2, 0.05, 520)
    noise(ctx, at, 'bandpass', 3200, 1.8, 0.24, 0.025)
    tone(ctx, at + 0.07, 'triangle', 640, 0.24, 0.08, 300)
    tone(ctx, at + 0.07, 'sine', 190, 0.2, 0.12, 100)
    noise(ctx, at + 0.07, 'bandpass', 1700, 1.4, 0.22, 0.035)
  })
}

/** Felt under a sliding piece. */
export function slide(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 900, 0.7, 0.08, 0.16, 2400)
  })
}

/** «كش!»: a small brass bell struck twice. */
export function checkBell(): void {
  play((ctx, at) => {
    for (const off of [0, 0.16]) {
      tone(ctx, at + off, 'sine', 1319, 0.09, 0.7)
      tone(ctx, at + off + 0.003, 'sine', 1976, 0.05, 0.55)
      tone(ctx, at + off + 0.006, 'sine', 3520, 0.015, 0.3)
    }
  })
}

/** A pawn crowned: a rising run of chimes. */
export function promote(): void {
  play((ctx, at) => {
    ;[1047, 1319, 1568, 2093].forEach((f, i) => {
      tone(ctx, at + i * 0.07, 'sine', f, 0.07, 0.5)
    })
  })
}

/** «دورك»: a small hand bell. */
export function bell(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 1568, 0.08, 1.1)
    tone(ctx, at + 0.004, 'sine', 2349, 0.04, 1.1)
    tone(ctx, at + 0.008, 'sine', 3951, 0.015, 1.1)
  })
}

/** The chess clock's button pressed down. */
export function clockPress(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 2800, 2.4, 0.16, 0.02)
    tone(ctx, at, 'square', 1900, 0.03, 0.025)
  })
}

/** The last seconds on a clock: a dry tick. */
export function tick(): void {
  play((ctx, at) => {
    noise(ctx, at, 'highpass', 5200, 1, 0.12, 0.018)
    tone(ctx, at, 'sine', 2600, 0.04, 0.03)
  })
}

/** Something heavy on the table: a king falling. */
export function thud(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 125, 0.55, 0.26, 44)
    noise(ctx, at, 'lowpass', 460, 0.8, 0.4, 0.09)
  })
}

/** A fallen king rocking on its side: knocks closing in. */
export function roll(): void {
  play((ctx, at) => {
    ;[0, 0.12, 0.21, 0.27, 0.31].forEach((off, i) => {
      tone(ctx, at + off, 'triangle', 560 - i * 30, 0.14 / (i + 1), 0.05, 300)
    })
  })
}

/** Air: something big passing close. */
export function whoosh(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 420, 0.9, 0.5, 0.34, 3400)
  }, delay)
}

/** Brass struck once, deep and long: the title landing. */
export function gong(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 98, 0.4, 2.2, 92)
    tone(ctx, at, 'sine', 196, 0.18, 1.6)
    tone(ctx, at + 0.004, 'sine', 294, 0.08, 1.2)
    tone(ctx, at + 0.008, 'sine', 523, 0.04, 0.9)
    noise(ctx, at, 'lowpass', 700, 0.7, 0.3, 0.12)
  })
}

// ── The oud ─────────────────────────────────────────────────────────────────
// Karplus-Strong: a noise burst sent round a delay line as long as the note's
// period, averaged a little each turn, which is what a plucked string does. A
// picked course is two strings a hair apart, and a hollow belly lifts the lows.

const strings = new Map<number, { buffer: AudioBuffer; rate: number }>()

function stringFor(ctx: AudioContext, freq: number) {
  const key = Math.round(freq * 4)
  const held = strings.get(key)
  if (held) return held
  const sr = ctx.sampleRate
  const period = Math.max(8, Math.round(sr / freq - 0.5))
  const frames = Math.floor(sr * 1.5)
  const buffer = ctx.createBuffer(1, frames, sr)
  const data = buffer.getChannelData(0)
  const pick = Math.max(1, Math.round(period * 0.14))
  for (let i = 0; i < period; i++) data[i] = Math.random() * 2 - 1
  // Plucked near the bridge: a comb thins the burst.
  for (let i = period - 1; i >= pick; i--) data[i] = (data[i] ?? 0) - 0.8 * (data[i - pick] ?? 0)
  const decay = 0.9958
  for (let i = period; i < frames; i++) {
    data[i] = decay * 0.5 * ((data[i - period] ?? 0) + (data[i - period - 1] ?? 0))
  }
  const made = { buffer, rate: sr / (period + 0.5) / freq }
  strings.set(key, made)
  return made
}

function pluck(ctx: AudioContext, at: number, freq: number, peak: number, length = 1.2) {
  const belly = ctx.createBiquadFilter()
  belly.type = 'peaking'
  belly.frequency.value = 240
  belly.Q.value = 0.9
  belly.gain.value = 7
  const top = ctx.createBiquadFilter()
  top.type = 'lowpass'
  top.frequency.value = 3400
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(peak, at)
  gain.gain.setValueAtTime(peak, at + length * 0.7)
  gain.gain.linearRampToValueAtTime(0, at + length)
  belly.connect(top).connect(gain).connect(out(ctx))
  const { buffer, rate } = stringFor(ctx, freq)
  for (const detune of [1, 1.0028]) {
    const src = ctx.createBufferSource()
    src.buffer = buffer
    // Its period was rounded to whole samples; this puts it back in tune.
    src.playbackRate.value = (1 / rate) * detune
    src.connect(belly)
    src.start(at)
    src.stop(at + length + 0.02)
  }
}

const D3 = 146.83
/** Semitones above the tonic to a frequency; a half is a maqam's neutral step. */
const note = (semi: number, root = D3 * 2) => root * 2 ** (semi / 12)

/** [semitones from D4, when (s), how hard]: hijaz has the wide step E♭–F♯, bayati the neutral E. */
const RIFFS: Readonly<Record<'win' | 'draw' | 'lose', readonly (readonly [number, number, number])[]>> = {
  draw: [
    [0, 0, 0.5],
    [3.5, 0.18, 0.44],
    [5, 0.36, 0.44],
    [7, 0.54, 0.5],
    [5, 0.76, 0.42],
    [3.5, 0.94, 0.42],
    [0, 1.16, 0.52],
    [-12, 1.16, 0.48],
  ],
  win: [
    [-12, 0, 0.7],
    [0, 0, 0.5],
    [4, 0.14, 0.46],
    [5, 0.28, 0.46],
    [7, 0.42, 0.52],
    [8, 0.58, 0.46],
    [7, 0.7, 0.42],
    [5, 0.82, 0.42],
    [4, 0.94, 0.42],
    [5, 1.06, 0.42],
    [7, 1.18, 0.5],
    [12, 1.34, 0.6],
    [12, 1.41, 0.36],
    [12, 1.48, 0.4],
    [12, 1.55, 0.36],
    [12, 1.62, 0.44],
    [-12, 1.72, 0.56],
    [7, 1.72, 0.42],
    [12, 1.72, 0.66],
  ],
  lose: [
    [5, 0, 0.52],
    [3, 0.26, 0.48],
    [1.5, 0.52, 0.5],
    [3, 0.8, 0.4],
    [1.5, 1.02, 0.46],
    [0, 1.3, 0.56],
    [-12, 1.3, 0.54],
  ],
}

/** A little riff on the oud: hijaz to win, bayati to lose, a calm turn for a draw. */
export function oudRiff(kind: 'win' | 'draw' | 'lose'): void {
  play((ctx, at) => {
    for (const [semi, off, peak] of RIFFS[kind]) pluck(ctx, at + off, note(semi), peak * 0.34)
  })
}
