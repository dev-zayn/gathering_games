import { BookOpen } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { cn } from '@/lib/utils'
import { RULES } from '../data/rules'

/** How طابو is played, a section at a time. `bare`: already on a sheet, no slab of its own. */
export function MonopolyRules({ bare }: { bare?: boolean }) {
  return (
    <section aria-labelledby={bare ? undefined : 'rules-title'} aria-label={bare ? 'القواعد' : undefined} className={cn('flex flex-col px-4 pt-3.5 pb-1', !bare && 'rounded-card border border-hairline bg-velvet shadow-slab')}>
      {!bare && (
        <h2 id="rules-title" className="flex items-center gap-2 pb-1 font-decree text-17 text-ink">
          <BookOpen aria-hidden className="size-4.5 text-gold" />
          القواعد
        </h2>
      )}
      <Accordion type="single" collapsible defaultValue="goal">
        {RULES.map((r) => (
          <AccordionItem key={r.id} value={r.id} className={cn(bare && 'border-paper-soft/30')}>
            <AccordionTrigger className={cn('font-decree text-16 font-normal', bare && 'text-paper-ink')}>{r.title}</AccordionTrigger>
            <AccordionContent className={cn('flex flex-col gap-2', bare && 'text-paper-ink')}>
              {r.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
