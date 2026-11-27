import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { RULES } from '../data/rules'

/** How a hand goes, section by section, the first one open. */
export function RulesList() {
  return (
    <Accordion type="single" collapsible defaultValue={RULES[0]?.title}>
      {RULES.map((r) => (
        <AccordionItem key={r.title} value={r.title}>
          <AccordionTrigger className="font-display text-17">{r.title}</AccordionTrigger>
          <AccordionContent>
            <ul className="flex list-disc flex-col gap-1.5 ps-5">
              {r.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
