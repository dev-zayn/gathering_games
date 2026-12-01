// اليد الذهبية's sounds, made on the spot (Web Audio, nothing fetched): a card
// flicked into the hand, cards laid and swept, the count's ticks climbing, a bell
// struck for the mult and a drum for a multiplier, chips clicking, a dealer's low
// note, a gong, and a vibraphone riff from the club's band at the end. Silent until
// the first touch (browsers allow audio only after a gesture), and never a throw:
// sound is garnish. One switch, `setSoundOn`.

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

/** A card flicked off the deck into the hand: a short dry snap of paper. */
export function deal(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 3800 * (1 + (Math.random() - 0.5) * 0.1), 1.4, 0.13, 0.035)
    noise(ctx, at + 0.012, 'highpass', 6000, 0.8, 0.05, 0.02)
  }, delay)
}

/** A card lifted out of the hand, or set back: a soft tap, higher on the lift. */
export function pick(up: boolean): void {
  play((ctx, at) => {
    tone(ctx, at, 'triangle', up ? 880 : 620, 0.08, 0.05, up ? 1100 : 480)
    noise(ctx, at, 'bandpass', 2600, 1.5, 0.06, 0.02)
  })
}

/** Cards laid down on the table: a slide and a knock. */
export function lay(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 1200, 0.7, 0.1, 0.14, 3200)
    tone(ctx, at + 0.1, 'sine', 220, 0.16, 0.1, 140)
  })
}

/** Cards thrown away: paper swept off the table. */
export function sweep(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 2400, 0.6, 0.12, 0.22, 700)
  })
}

/** A beat of the count: a tick, higher as the count climbs (`step` from 0). */
export function count(step: number): void {
  play((ctx, at) => {
    const f = 520 * 2 ** (Math.min(step, 24) / 12)
    tone(ctx, at, 'triangle', f, 0.11, 0.07)
    noise(ctx, at, 'bandpass', f * 3, 2, 0.05, 0.015)
  })
}

/** The mult rising: a small bell struck, bright. */
export function chime(step: number): void {
  play((ctx, at) => {
    const f = 880 * 2 ** (Math.min(step, 24) / 12)
    tone(ctx, at, 'sine', f, 0.09, 0.4)
    tone(ctx, at + 0.003, 'sine', f * 2.01, 0.035, 0.28)
  })
}

/** The mult multiplied: a deep drum and a bronze ring over it. */
export function times(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 110, 0.5, 0.3, 55)
    noise(ctx, at, 'lowpass', 600, 0.8, 0.35, 0.08)
    tone(ctx, at + 0.02, 'sine', 659, 0.08, 0.9)
    tone(ctx, at + 0.025, 'sine', 988, 0.05, 0.7)
  })
}

/** The play's score landing in the trial's total: a rush up and a chime. */
export function land(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 500, 0.9, 0.25, 0.3, 3000)
    ;[784, 988, 1175].forEach((f, i) => {
      tone(ctx, at + 0.18 + i * 0.05, 'sine', f, 0.07, 0.6)
    })
  })
}

/** Money: a ring of coins. */
export function coin(delay = 0): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 2093, 0.07, 0.25)
    tone(ctx, at + 0.004, 'sine', 3136, 0.04, 0.2)
    tone(ctx, at + 0.06, 'sine', 2637, 0.05, 0.3)
  }, delay)
}

/** The deck shuffled: a riffle. */
export function riffle(): void {
  play((ctx, at) => {
    for (let i = 0; i < 9; i++) noise(ctx, at + i * 0.025, 'bandpass', 3000 + i * 120, 1.2, 0.06, 0.02)
  })
}

/** A dealer wakes: a low growl rising through the floor. */
export function growl(): void {
  play((ctx, at) => {
    noise(ctx, at, 'lowpass', 180, 1.2, 0.45, 0.9, 520)
    tone(ctx, at, 'sawtooth', 62, 0.08, 0.9, 48)
  })
}

/** «دورك»: a small hand bell. */
export function bell(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 1568, 0.08, 1.1)
    tone(ctx, at + 0.004, 'sine', 2349, 0.04, 1.1)
  })
}

/** Something heavy on the table. */
export function thud(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 125, 0.55, 0.26, 44)
    noise(ctx, at, 'lowpass', 460, 0.8, 0.4, 0.09)
  })
}

/** Air: something big passing close. */
export function whoosh(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 420, 0.9, 0.5, 0.34, 3400)
  }, delay)
}

/** Bronze struck once, deep and long: the title landing, a floor opening. */
export function gong(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 98, 0.4, 2.2, 92)
    tone(ctx, at, 'sine', 196, 0.18, 1.6)
    tone(ctx, at + 0.004, 'sine', 294, 0.08, 1.2)
    tone(ctx, at + 0.008, 'sine', 523, 0.04, 0.9)
    noise(ctx, at, 'lowpass', 700, 0.7, 0.3, 0.12)
  })
}

// ── The vibraphone ──────────────────────────────────────────────────────────
// A struck metal bar over a resonator: a sine with a faint octave partial, a
// soft attack, a long ring and the motor's slow tremolo. A club's band plays
// the run's end: a major-seventh run to win, a minor walk down to lose.

function bar(ctx: AudioContext, at: number, freq: number, peak: number, length = 1.6) {
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(peak, at + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  // The motor: the volume swells and falls a few times a second.
  const tremolo = ctx.createGain()
  tremolo.gain.value = 1
  const lfo = ctx.createOscillator()
  lfo.frequency.value = 5.2
  const depth = ctx.createGain()
  depth.gain.value = 0.25
  lfo.connect(depth).connect(tremolo.gain)
  gain.connect(tremolo).connect(out(ctx))
  for (const [mult, level] of [
    [1, 1],
    [4, 0.12],
  ] as const) {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq * mult
    g.gain.value = level
    osc.connect(g).connect(gain)
    osc.start(at)
    osc.stop(at + length + 0.05)
  }
  lfo.start(at)
  lfo.stop(at + length + 0.05)
}

const C4 = 261.63
const note = (semi: number) => C4 * 2 ** (semi / 12)

/** [semitones from C4, when (s), how hard]. */
const RIFFS: Readonly<Record<'win' | 'draw' | 'lose', readonly (readonly [number, number, number])[]>> = {
  win: [
    [0, 0, 0.5],
    [4, 0.12, 0.46],
    [7, 0.24, 0.46],
    [11, 0.36, 0.5],
    [12, 0.5, 0.52],
    [16, 0.64, 0.5],
    [19, 0.78, 0.55],
    [0, 1.0, 0.4],
    [11, 1.0, 0.4],
    [16, 1.0, 0.45],
    [24, 1.0, 0.5],
  ],
  draw: [
    [7, 0, 0.45],
    [5, 0.2, 0.42],
    [4, 0.4, 0.42],
    [0, 0.62, 0.45],
  ],
  lose: [
    [12, 0, 0.45],
    [8, 0.26, 0.42],
    [7, 0.52, 0.42],
    [3, 0.8, 0.42],
    [0, 1.1, 0.5],
    [-12, 1.1, 0.45],
  ],
}

/** The band's riff: a major-seventh run to win, a minor walk down to lose, a turn for a draw. */
export function riff(kind: 'win' | 'draw' | 'lose'): void {
  play((ctx, at) => {
    for (const [semi, off, peak] of RIFFS[kind]) bar(ctx, at + off, note(semi), peak * 0.22)
  })
}
