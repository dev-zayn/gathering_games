const COLOURS = ['bg-saffron', 'bg-mint', 'bg-pome', 'bg-sky', 'bg-plum', 'bg-paper'] as const

/** Paper bits falling over the room: the word guessed, the winner. Thirty, never more. */
export function Confetti({ seed = 1 }: { seed?: number }) {
  const bits = Array.from({ length: 30 }, (_, i) => {
    const r = Math.sin(seed * 97 + i * 31.7) * 10_000
    const f = r - Math.floor(r)
    return { i, left: `${String(Math.round(f * 100))}%`, x: `${String(Math.round((f - 0.5) * 160))}px`, r: `${String(Math.round(180 + f * 540))}deg`, delay: `${String(Math.round(f * 500))}ms`, colour: COLOURS[i % COLOURS.length] }
  })
  return (
    <div className="absolute inset-x-0 top-0 h-0">
      {bits.map((b) => (
        <span
          key={b.i}
          className={`absolute top-0 h-3 w-2 animate-confetti rounded-[2px] border border-ink ${b.colour ?? 'bg-saffron'}`}
          style={{ left: b.left, animationDelay: b.delay, ['--x' as string]: b.x, ['--r' as string]: b.r }}
        />
      ))}
    </div>
  )
}
