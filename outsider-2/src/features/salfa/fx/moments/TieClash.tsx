import { Face } from '../../art/faces/Face'

interface Props {
  tied: { look: number; name: string }[]
}

/** The most votes shared: the tied faces bump heads, and the runoff is theirs. */
export function TieClash({ tied }: Props) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-indigo/75 px-6">
      <div className="flex flex-wrap justify-center gap-3">
        {tied.slice(0, 6).map((t, i) => (
          <span key={t.name + String(i)} className="flex animate-slap flex-col items-center gap-1" style={{ animationDelay: `${String(i * 120)}ms` }}>
            <span className="size-20 overflow-hidden rounded-full border-[3px] border-ink bg-paper shadow-sticker">
              <Face look={t.look} mood="shock" className="size-full" />
            </span>
            <span className="max-w-24 truncate rounded-full border-2 border-ink bg-paper px-2 text-13 font-bold text-ink">{t.name}</span>
          </span>
        ))}
      </div>
      <div className="animate-slap rounded-card border-[3px] border-ink bg-saffron px-5 py-2 text-center shadow-sticker-lg" style={{ rotate: '-4deg', animationDelay: '300ms' }}>
        <span className="block font-display text-40 leading-tight text-ink">تعادل!</span>
        <span className="text-15 font-semibold text-ink">تصويت ثاني بيناتهم بس</span>
      </div>
    </div>
  )
}
