/** On a mafioso's phone only: the others in on it, each a red chip. */
export function Partners({ names }: { names: readonly string[] }) {
  if (names.length === 0) return null
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="font-display text-17 leading-tight text-blood-lit">جماعتك</span>
      <ul className="flex flex-wrap justify-center gap-1.5">
        {names.map((n) => (
          <li key={n} className="rounded-full border-2 border-ink bg-blood px-3 pt-0.5 font-display text-17 leading-snug text-paper-lit">
            {n}
          </li>
        ))}
      </ul>
    </div>
  )
}
