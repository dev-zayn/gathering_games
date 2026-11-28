/** Where the stars are, in % of the scene: x, y, and the twinkle's delay in seconds. */
const STARS: readonly (readonly [number, number, number])[] = [
  [12, 14, 0.2],
  [30, 4, 1.5],
  [74, 9, 0.8],
  [90, 30, 1.9],
  [6, 44, 1.1],
]

/** The sky over the pedestal: a crescent moon and a few stars twinkling, drawn behind everything. */
export function NightSky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {STARS.map(([x, y, delay]) => (
        <span
          key={`${String(x)}-${String(y)}`}
          className="absolute size-1 animate-lamp rounded-full bg-gold-lit"
          style={{ left: `${String(x)}%`, top: `${String(y)}%`, animationDelay: `${String(delay)}s` }}
        />
      ))}
      <svg viewBox="0 0 40 40" className="absolute end-6 top-3 size-11 short:size-8">
        <path d="M27 3a18 18 0 1 0 10 25A15 15 0 0 1 27 3Z" fill="#fbf4df" opacity="0.9" />
      </svg>
    </div>
  )
}
