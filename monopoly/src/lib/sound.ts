// طابو's sounds, made on the spot (Web Audio, nothing fetched): dice in a fist
// and on the table, a token's hop, coins and the cash drawer, a gavel, a siren
// and the cell door, paper slapped down, a brass fanfare, and an oud plucked in
// a maqam. Silent until the first touch (browsers allow audio only after a
// gesture), and never a throw: sound is garnish. One switch, `setSoundOn`.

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

/** A coin landing on coins, `delay` seconds from now: two bright, slightly detuned partials. */
export function clink(delay = 0): void {
  play((ctx, at) => {
    const pitch = 1 + (Math.random() - 0.5) * 0.08
    tone(ctx, at, 'sine', 3520 * pitch, 0.06, 0.22)
    tone(ctx, at, 'sine', 5280 * pitch, 0.035, 0.16)
    noise(ctx, at, 'highpass', 6000, 0.7, 0.06, 0.03)
  }, delay)
}

/** A card slid over a table. */
export function swish(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 1800, 0.8, 0.26, 0.16, 5200)
  }, delay)
}

/** A rubber stamp brought down hard. */
export function stamp(delay = 0): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 150, 0.45, 0.22, 48)
    noise(ctx, at, 'lowpass', 900, 0.7, 0.32, 0.12)
  }, delay)
}

/** «دورك»: a small hand bell. */
export function bell(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 1568, 0.08, 1.1)
    tone(ctx, at + 0.004, 'sine', 2349, 0.04, 1.1)
    tone(ctx, at + 0.008, 'sine', 3951, 0.015, 1.1)
  })
}

/** Two dice knocking in a fist. */
export function diceRattle(): void {
  play((ctx, at) => {
    for (let i = 0; i < 6; i++) {
      const t = at + i * 0.034 + Math.random() * 0.016
      noise(ctx, t, 'bandpass', 2600 + Math.random() * 2200, 3, 0.5, 0.024)
      if (i % 2 === 0) tone(ctx, t, 'triangle', 900 + Math.random() * 500, 0.03, 0.03)
    }
  })
}

/** The dice knocking on the table; `force` falls with each bounce. */
export function diceLand(force = 1): void {
  play((ctx, at) => {
    for (const off of [0, 0.022 + Math.random() * 0.02]) {
      tone(ctx, at + off, 'triangle', 310 + Math.random() * 90, 0.2 * force, 0.07, 150)
      noise(ctx, at + off, 'bandpass', 1500 + Math.random() * 900, 1.4, 0.26 * force, 0.04)
    }
  })
}

/** A token's hop onto the next space: a wooden tick that climbs with `pitch`. */
export function hop(pitch = 1): void {
  play((ctx, at) => {
    tone(ctx, at, 'triangle', 460 * pitch, 0.13, 0.09, 280 * pitch)
    noise(ctx, at, 'bandpass', 2200 * pitch, 1.2, 0.08, 0.025)
  })
}

/** Ka-ching: the keys, the drawer, the bell. */
export function cashRegister(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 3000, 2.5, 0.16, 0.03)
    noise(ctx, at + 0.05, 'lowpass', 700, 0.8, 0.26, 0.07)
    const ring = at + 0.09
    tone(ctx, ring, 'sine', 2093, 0.14, 0.55)
    tone(ctx, ring, 'sine', 3136, 0.09, 0.45)
    tone(ctx, ring + 0.002, 'sine', 4186, 0.04, 0.32)
    tone(ctx, ring + 0.09, 'sine', 2637, 0.05, 0.42)
  })
}

/** A gavel on the block: hard wood, then the table under it. */
export function gavel(delay = 0): void {
  play((ctx, at) => {
    tone(ctx, at, 'triangle', 780, 0.32, 0.075, 210)
    tone(ctx, at, 'sine', 170, 0.42, 0.18, 55)
    noise(ctx, at, 'bandpass', 2400, 1.1, 0.24, 0.03)
  }, delay)
}

/** A police car's two tones, for `seconds`. */
export function siren(seconds = 1.5): void {
  play((ctx, at) => {
    const osc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    filter.type = 'bandpass'
    filter.frequency.value = 1300
    filter.Q.value = 0.8
    const beat = 0.3
    for (let i = 0; i * beat < seconds; i++) {
      osc.frequency.setValueAtTime(i % 2 ? 660 : 880, at + i * beat)
      osc.frequency.linearRampToValueAtTime(i % 2 ? 880 : 660, at + (i + 1) * beat)
    }
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(0.2, at + 0.12)
    gain.gain.setValueAtTime(0.2, at + seconds - 0.3)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds)
    osc.connect(filter).connect(gain).connect(out(ctx))
    osc.start(at)
    osc.stop(at + seconds + 0.03)
  })
}

/** The cell door: iron on iron, ringing, over a boom in the floor. */
export function barsSlam(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 100, 0.55, 0.4, 36)
    noise(ctx, at, 'lowpass', 1400, 0.7, 0.42, 0.14)
    for (const [freq, peak, length] of [
      [214, 0.1, 0.7],
      [531, 0.08, 0.55],
      [867, 0.06, 0.42],
      [1327, 0.045, 0.32],
      [2011, 0.03, 0.2],
    ] as const) {
      tone(ctx, at + 0.004, 'square', freq, peak, length)
    }
  })
}

/** A single iron knock: a jail try that failed. */
export function clank(): void {
  play((ctx, at) => {
    for (const [freq, peak] of [
      [640, 0.11],
      [1185, 0.07],
      [1871, 0.04],
    ] as const) {
      tone(ctx, at, 'square', freq, peak, 0.2)
    }
    noise(ctx, at, 'bandpass', 2400, 1.5, 0.2, 0.03)
  })
}

/** Something heavy on the table. */
export function thud(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 125, 0.55, 0.26, 44)
    noise(ctx, at, 'lowpass', 460, 0.8, 0.4, 0.09)
  })
}

/** Paper smacked flat with a palm. */
export function paperSlap(): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 1500, 0.6, 0.55, 0.07)
    noise(ctx, at, 'highpass', 4200, 0.7, 0.14, 0.035)
    tone(ctx, at, 'sine', 190, 0.16, 0.06, 90)
  })
}

/** Air: something big passing close. */
export function whoosh(delay = 0): void {
  play((ctx, at) => {
    noise(ctx, at, 'bandpass', 420, 0.9, 0.5, 0.34, 3400)
  }, delay)
}

/** A hammer's two taps on a nail, then a chime: something got built. */
export function hammerChime(big = false): void {
  play((ctx, at) => {
    for (const off of [0, 0.13]) {
      tone(ctx, at + off, 'triangle', 1040, 0.16, 0.05, 480)
      noise(ctx, at + off, 'bandpass', 3300, 2, 0.14, 0.022)
    }
    const ring = at + 0.26
    tone(ctx, ring, 'sine', big ? 1175 : 1568, 0.08, 0.6)
    tone(ctx, ring + 0.07, 'sine', big ? 1760 : 2093, 0.06, 0.55)
  })
}

/** A building sold back: the same chime, going down. */
export function hammerDown(): void {
  play((ctx, at) => {
    tone(ctx, at, 'triangle', 700, 0.1, 0.06, 320)
    tone(ctx, at + 0.08, 'sine', 988, 0.05, 0.3, 660)
  })
}

/** A bright pop: a token set on the table. */
export function pop(): void {
  play((ctx, at) => {
    tone(ctx, at, 'sine', 420, 0.2, 0.1, 1050)
  })
}

/** A wall clock striking, `strokes` times. */
export function clockChime(strokes = 3): void {
  play((ctx, at) => {
    for (let i = 0; i < strokes; i++) {
      const t = at + i * 0.38
      tone(ctx, t, 'sine', 523, 0.16, 0.95)
      tone(ctx, t, 'sine', 1047, 0.06, 0.7)
      tone(ctx, t, 'sine', 1661, 0.03, 0.42)
      noise(ctx, t, 'bandpass', 1900, 2, 0.08, 0.02)
    }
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

/** The brass: `big` for a hotel or a crown. */
export function fanfare(big = false): void {
  play((ctx, at) => {
    const steps = [
      [392, 0, 0.14],
      [523, 0.13, 0.14],
      [659, 0.26, 0.14],
      [784, 0.39, big ? 0.72 : 0.5],
    ] as const
    for (const [freq, off, length] of steps) {
      brass(ctx, at + off, freq, big ? 0.17 : 0.13, length)
      tone(ctx, at + off, 'triangle', freq * 2, big ? 0.05 : 0.03, length)
    }
    if (big) brass(ctx, at + 0.39, 523, 0.12, 0.72)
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
const RIFFS: Readonly<Record<'win' | 'monopoly' | 'lose', readonly (readonly [number, number, number])[]>> = {
  monopoly: [
    [-12, 0, 0.7],
    [0, 0, 0.5],
    [1, 0.11, 0.42],
    [4, 0.22, 0.46],
    [5, 0.33, 0.44],
    [7, 0.44, 0.54],
    [8, 0.6, 0.48],
    [7, 0.71, 0.44],
    [12, 0.84, 0.62],
    [12, 0.92, 0.36],
    [12, 1, 0.42],
    [12, 1.08, 0.36],
    [-12, 1.16, 0.5],
    [12, 1.16, 0.66],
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

/** A little riff on the oud: hijaz to win, bayati to lose. */
export function oudRiff(kind: 'win' | 'monopoly' | 'lose'): void {
  play((ctx, at) => {
    for (const [semi, off, peak] of RIFFS[kind]) pluck(ctx, at + off, note(semi), peak * 0.34)
  })
}
