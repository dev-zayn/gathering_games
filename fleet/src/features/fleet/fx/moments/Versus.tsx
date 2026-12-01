import { Emblem } from '../../art/props'

/** The battle joined: the two commanders' names across a hazard band, and who fires first. */
export function Versus({ me, them, first }: { me: string; them: string; first: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-palace/85 px-6">
      <Emblem className="size-24 animate-crown" />
      <p className="animate-celebrate font-decree text-40 leading-tight text-gold">إلى المعركة!</p>
      <div className="flex w-full max-w-sm items-center justify-between gap-3 text-18 font-bold">
        <span className="min-w-0 flex-1 truncate text-center text-turquoise-lit">{me}</span>
        <span className="font-decree text-24 text-ink-faint">ضد</span>
        <span className="min-w-0 flex-1 truncate text-center text-crimson-lit">{them}</span>
      </div>
      <p className="animate-rise-in rounded-full border border-gold/50 px-4 py-1 text-15 font-semibold text-gold-lit [animation-delay:300ms]">{first}</p>
    </div>
  )
}
