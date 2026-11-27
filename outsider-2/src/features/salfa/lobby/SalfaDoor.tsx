import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { CategoryPicker } from './CategoryPicker'
import { RulesList } from './RulesList'
import { SetupPanel } from './SetupPanel'

/**
 * The front door's own part: how this phone sets the گعدة when it hosts (the
 * same set-up the lobby shows, kept on the phone), and how a hand goes.
 */
export function SalfaDoor() {
  return (
    <>
      <section className="rounded-card border-[2.5px] border-ink paper-grain px-4 py-1 shadow-sticker">
        <Accordion type="single" collapsible>
          <AccordionItem value="setup" className="border-b-0">
            <AccordionTrigger className="font-display text-18">ترتيب الگعدة</AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col gap-4 pb-1">
                <SetupPanel />
                <CategoryPicker />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
      <section aria-label="شلون نلعب" className="rounded-card border-[2.5px] border-ink bg-paper px-4 py-1 shadow-sticker">
        <h2 className="pt-3 font-display text-18 text-ink">شلون نلعب</h2>
        <RulesList />
      </section>
    </>
  )
}
