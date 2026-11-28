import { cn } from '@/lib/utils'

/** On the detective's phone only: every answer so far, each name with its stamp. */
export function Notes({ notes }: { notes: readonly { name: string; isMafia: boolean }[] }) {
  if (notes.length === 0) return null
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="font-display text-17 leading-tight text-chalk">ملاحظاتك</span>
      <ul className="flex flex-wrap justify-center gap-1.5">
        {notes.map((n, i) => (
          <li
            // A name can be checked twice: its night tells the two apart.
            key={`${n.name}-${String(i)}`}
            className={cn('rounded-full border-2 border-ink px-3 pt-0.5 font-display text-15 leading-snug', n.isMafia ? 'bg-blood text-paper-lit' : 'bg-paper text-ink')}
          >
            {`${n.name}: ${n.isMafia ? 'مافيا!' : 'بريء'}`}
          </li>
        ))}
      </ul>
    </div>
  )
}
