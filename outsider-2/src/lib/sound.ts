// برا السالفة's sounds, made on the spot (Web Audio, nothing fetched): paper
// cards dealt and turned, a spoon on an istikan, a bubble's pop, a finger's
// whoosh and thump, a drumroll, the unmasking's sting, a bell for the word
// guessed, a buzzer and crumpled paper for a miss, a little brass. Silent until
// the first touch (browsers allow audio only after a gesture), and never a
// throw: sound is garnish. One switch, `setSoundOn` (in «أكثر»).

import { StorageKeys } from '@/constants/storage'
import { createPersistedStore } from '@/lib/persisted-store'

let audio: AudioContext | null = null
let bus: AudioNode | null = null

const switched = createPersistedStore<boolean>(StorageKeys.sound, true, (v): v is boolean => typeof v === 'boolean')

/** The switch itself, for a key that shows it. */
export const soundStore = switched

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

/** A horn's note: a sawtooth behind a closing filter. */
function brass(ctx: AudioContext, at: number, freq: number, peak: number, length: number, bend?: number) {
  const osc = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(freq, at)
  if (bend) osc.frequency.exponentialRampToValueAtTime(bend, at + length)
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(600, at)
  filter.frequency.exponentialRampToValueAtTime(3200, at + 0.05)
  filter.frequency.exponentialRampToValueAtTime(900, at + length)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(peak, at + 0.025)
  gain.gain.setValueAtTime(peak, at + length * 0.7)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  osc.connect(filter).connect(gain).connect(out(ctx))
  osc.start(at)
  osc.stop(at + length + 0.03)
}

/** A card turned over in the hand. */
export function flip(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 2400, 0.9, 0.18, 0.09, 5200)
    tone(ctx, at + 0.05, 'sine', 210, 0.08, 0.07, 140)
  }, delay)
}

/** Cards dealt round the rug, `n` of them. */
export function deal(n: number): void {
  play((ctx, at) => {
    for (let i = 0; i < n; i++) noise(ctx, at + i * 0.09, 'bandpass', 1900 + (i % 3) * 300, 0.8, 0.2, 0.08, 4800)
  })
}

/** A spoon on an istikan: the tray's own little bell. */
export function istikan(delay = 0): void {
  play((ctx, at) => {
    const pitch = 1 + (Math.random() - 0.5) * 0.06
    tone(ctx, at, 'sine', 2960 * pitch, 0.07, 0.4)
    tone(ctx, at, 'sine', 4440 * pitch, 0.03, 0.25)
    noise(ctx, at, 'highpass', 7000, 0.7, 0.04, 0.02)
  }, delay)
}

/** A speech bubble popping out of a mouth. */
export function pop(delay = 0): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 380, 0.2, 0.09, 980)
  }, delay)
}

/** A typed line landing: two quick notes, a question rising, an answer falling. */
export function blip(rising: boolean): void {
  play((ctx, at) => {
    const [a, b] = rising ? [660, 880] : [880, 587]
    tone(ctx, at, 'triangle', a, 0.11, 0.09)
    tone(ctx, at + 0.08, 'triangle', b, 0.11, 0.14)
  })
}

/** Something flying across the room. */
export function whoosh(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 600, 1.1, 0.22, 0.28, 2800)
  }, delay)
}

/** A finger landing on a seat. */
export function thump(delay = 0): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 170, 0.34, 0.18, 60)
    noise(ctx, at, 'lowpass', 700, 0.7, 0.2, 0.08)
  }, delay)
}

/** A snare roll, `seconds` long, swelling. */
export function drumroll(seconds = 1): void {
  play((ctx, at) => {
    const hits = Math.round(seconds * 22)
    for (let i = 0; i < hits; i++) {
      const swell = 0.05 + (i / hits) * 0.16
      noise(ctx, at + i / 22, 'bandpass', 2600, 0.7, swell, 0.05)
    }
  })
}

/** The unmasking: a stab of brass over a low hit. */
export function sting(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 82, 0.4, 0.9, 41)
    noise(ctx, at, 'lowpass', 500, 0.7, 0.3, 0.3)
    for (const f of [311, 370, 466]) brass(ctx, at, f, 0.1, 0.7)
  })
}

/** «صح!»: a bright bell chord. */
export function ding(): void {
  play((ctx, at) => {
    for (const [f, i] of [
      [1047, 0],
      [1319, 1],
      [1568, 2],
      [2093, 3],
    ] as const) {
      tone(ctx, at + i * 0.07, 'sine', f, 0.09, 0.9)
    }
  })
}

/** A miss: a buzzer. */
export function buzz(): void {
  play((ctx, at) => {
    tone(ctx, at, 'square', 110, 0.08, 0.42, 98)
    tone(ctx, at, 'sawtooth', 116, 0.05, 0.42, 92)
  })
}

/** Paper crumpled in a fist. */
export function crumple(): void {
  play((ctx, at) => {
    for (let i = 0; i < 7; i++) noise(ctx, at + i * 0.045 + Math.random() * 0.02, 'bandpass', 2500 + Math.random() * 2500, 1.2, 0.14, 0.05)
  })
}

/** A clock's last seconds. */
export function tick(): void {
  play((ctx, at) => {
    tone(ctx, at, 'square', 1800, 0.03, 0.03)
  })
}

/** Wah, wah, wah, waaah: a muted horn falling. */
export function sadTrombone(): void {
  play((ctx, at) => {
    const notes = [
      [233, 0.3],
      [220, 0.3],
      [208, 0.3],
    ] as const
    let t = at
    for (const [freq, length] of notes) {
      brass(ctx, t, freq, 0.16, length * 0.94)
      t += length
    }
    brass(ctx, t, 196, 0.18, 0.72, 172)
  })
}

/** The brass: `big` for the game's winner. */
export function fanfare(big = false): void {
  play((ctx, at) => {
    const steps = [
      [392, 0, 0.14],
      [523, 0.13, 0.14],
      [659, 0.26, 0.14],
      [784, 0.39, big ? 0.72 : 0.5],
    ] as const
    for (const [f, t, l] of steps) brass(ctx, at + t, f, 0.12, l)
    if (big) for (const f of [523, 659]) brass(ctx, at + 0.39, f, 0.07, 0.72)
  })
}
