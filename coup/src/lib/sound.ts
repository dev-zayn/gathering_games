// انقلاب's sounds, made on the spot (Web Audio, nothing fetched): coins
// clinking into a purse, a card swishing over velvet, a stamp coming down,
// the brass stab of a challenge, a blade, the drum and boom of a coup, a
// fanfare for the crown, and a small bell when it is your turn. Silent
// until the first touch (browsers allow audio only after a gesture), and
// never a throw: sound is garnish.

let audio: AudioContext | null = null

function unlock() {
  try {
    audio ??= new AudioContext()
    void audio.resume()
  } catch {
    // No Web Audio here.
  }
}
window.addEventListener('pointerdown', unlock, { passive: true })

const ready = (): AudioContext | null => (audio?.state === 'running' ? audio : null)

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
  src.connect(filter).connect(gain).connect(ctx.destination)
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
  osc.connect(gain).connect(ctx.destination)
  osc.start(at)
  osc.stop(at + length + 0.03)
}

/** A coin landing on coins, `delay` seconds from now: two bright, slightly detuned partials. */
export function clink(delay = 0): void {
  const ctx = ready()
  if (!ctx) return
  const at = ctx.currentTime + delay
  const pitch = 1 + (Math.random() - 0.5) * 0.08
  tone(ctx, at, 'sine', 3520 * pitch, 0.06, 0.22)
  tone(ctx, at, 'sine', 5280 * pitch, 0.035, 0.16)
  noise(ctx, at, 'highpass', 6000, 0.7, 0.06, 0.03)
}

/** A card slid over velvet. */
export function swish(delay = 0): void {
  const ctx = ready()
  if (!ctx) return
  noise(ctx, ctx.currentTime + delay, 'bandpass', 1800, 0.8, 0.16, 0.16, 5200)
}

/** A stamp or a seal brought down hard. */
export function stamp(delay = 0): void {
  const ctx = ready()
  if (!ctx) return
  const at = ctx.currentTime + delay
  tone(ctx, at, 'sine', 150, 0.45, 0.22, 48)
  noise(ctx, at, 'lowpass', 900, 0.7, 0.32, 0.12)
}

/** «ما أصدّگ!»: a brass stab, two notes a tritone apart. */
export function gasp(): void {
  const ctx = ready()
  if (!ctx) return
  const at = ctx.currentTime
  for (const [freq, off] of [
    [220, 0],
    [311, 0],
    [233, 0.16],
    [330, 0.16],
  ] as const) {
    const osc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.value = freq
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(2400, at + off)
    filter.frequency.exponentialRampToValueAtTime(500, at + off + 0.35)
    gain.gain.setValueAtTime(0.0001, at + off)
    gain.gain.exponentialRampToValueAtTime(0.07, at + off + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + off + 0.4)
    osc.connect(filter).connect(gain).connect(ctx.destination)
    osc.start(at + off)
    osc.stop(at + off + 0.45)
  }
}

/** The truth shown: a bright major third. A lie caught: the same, falling. */
export function verdict(truthful: boolean): void {
  const ctx = ready()
  if (!ctx) return
  const at = ctx.currentTime
  const notes = truthful ? [523, 659, 784] : [392, 370, 262]
  notes.forEach((freq, i) => {
    tone(ctx, at + i * 0.09, truthful ? 'triangle' : 'sawtooth', freq, truthful ? 0.09 : 0.05, 0.36)
  })
}

/** A blade drawn through the air. */
export function blade(): void {
  const ctx = ready()
  if (!ctx) return
  noise(ctx, ctx.currentTime, 'highpass', 2200, 1.2, 0.22, 0.3, 9000)
}

/** A coup: a roll on the drum, then the boom. */
export function boom(): void {
  const ctx = ready()
  if (!ctx) return
  const t0 = ctx.currentTime
  for (let i = 0; i < 9; i++) noise(ctx, t0 + i * 0.045, 'bandpass', 220, 1.1, 0.12 + i * 0.02, 0.06)
  tone(ctx, t0 + 0.42, 'sine', 90, 0.6, 0.9, 32)
  noise(ctx, t0 + 0.42, 'lowpass', 600, 0.6, 0.45, 0.6)
}

/** The crown: a short fanfare. */
export function fanfare(): void {
  const ctx = ready()
  if (!ctx) return
  const t0 = ctx.currentTime
  ;[
    [392, 0, 0.18],
    [523, 0.16, 0.18],
    [659, 0.32, 0.18],
    [784, 0.48, 0.7],
  ].forEach(([freq = 0, at = 0, length = 0]) => {
    tone(ctx, t0 + at, 'triangle', freq, 0.11, length)
    tone(ctx, t0 + at, 'sine', freq * 2, 0.03, length)
  })
}

/** «دورك»: a small hand bell. */
export function bell(): void {
  const ctx = ready()
  if (!ctx) return
  const t0 = ctx.currentTime
  ;[
    [1568, 0.08],
    [2349, 0.04],
    [3951, 0.015],
  ].forEach(([freq = 0, peak = 0], i) => {
    tone(ctx, t0 + i * 0.004, 'sine', freq, peak, 1.1)
  })
}
