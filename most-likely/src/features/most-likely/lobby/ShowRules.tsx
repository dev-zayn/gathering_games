import { cn } from '@/lib/utils'

const STEPS = [
  'تطلع بطاقة «منو أكثر واحد…»، مثلاً منو أكثر واحد ينام بالعزيمة؟',
  'كل واحد يصوّت بالسر من موبايله على واحد من الشلة (مو على نفسه).',
  'اللي ياخذ أكثر أصوات ياخذ تاج 👑. إذا تعادلوا، التاج للكل.',
  'بعد آخر بطاقة، اللي جمع أكثر تيجان هو بطل الجولة.',
] as const

/** How منو أكثر واحد؟ is played, in four steps: on the door's sheet and in the room. */
export function ShowRules({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3 text-ink', className)}>
      <ol className="flex flex-col gap-2.5">
        {STEPS.map((text, i) => (
          <li key={text} className="flex items-start gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-gold font-display text-17 leading-none">{String(i + 1)}</span>
            <p className="pt-1 text-14 leading-relaxed text-ink-soft">{text}</p>
          </li>
        ))}
      </ol>
      <p className="rounded-control bg-gold-soft px-3 py-2 text-center text-13 font-semibold text-ink-soft">نضحك ويّا اللي ياخذ التاج، مو عليه 😄</p>
    </div>
  )
}
