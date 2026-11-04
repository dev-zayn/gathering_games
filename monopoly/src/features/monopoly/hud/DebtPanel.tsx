import { m, useReducedMotion } from 'framer-motion'
import { Folder, Skull } from 'lucide-react'
import type { DebtView, MonopolyView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { ask } from '@/lib/miniapp'
import { realtime } from '@/lib/realtime/connection'
import { partyName, playerOf } from '../lib/players'
import { sheets } from '../sheets/sheets-store'
import { Amount } from './Amount'
import { li } from './lib/arabic'
import { Seconds } from './Seconds'

async function goBankrupt() {
  const sure = await ask({ title: 'تعلن إفلاسك؟', body: 'تطلع من اللعبة وكل أملاكك تروح لغيرك.', confirmText: 'أفلست', cancelText: 'أحاول' })
  if (sure) realtime.act({ type: 'bankrupt' })
}

/** A debt on this phone, a final notice on paper: how much, how much short, what could be raised, and the clock. */
export function DebtPanel({ view, me, debt, now }: { view: MonopolyView; me: string; debt: DebtView; now: number }) {
  const still = useReducedMotion()
  const cash = playerOf(view, me)?.cash ?? 0
  const short = Math.max(0, debt.amount - cash)
  // The meter: the whole bar is the debt; what's held and what could be raised fill it.
  const span = Math.max(debt.amount, debt.raisable, 1)
  return (
    <m.div
      initial={still ? false : { y: 90, rotate: 2, opacity: 0 }}
      animate={{ y: 0, rotate: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
      className="relative flex w-full flex-col gap-2 overflow-hidden rounded-card border-2 border-crimson-deep paper-face p-3 shadow-court"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="font-deed text-16 font-bold">{`مطلوب منك ${li(partyName(view, debt.to))}`}</p>
        <span className="rounded-full bg-paper-ink px-2.5 py-0.5">
          <Seconds until={debt.until} now={now} className="text-16 leading-none text-paper-lit" />
        </span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <Amount value={debt.amount} className="text-40 text-crimson" coinClass="size-8" />
        <p className="pb-1 text-13 font-semibold text-crimson">
          {'ناقصك '}
          <bdi className="font-decree text-18">{short}</bdi>
        </p>
      </div>
      <div
        role="meter"
        aria-label="شگد تگدر تدبّر"
        aria-valuemin={0}
        aria-valuemax={span}
        aria-valuenow={debt.raisable}
        className="relative h-3.5 overflow-hidden rounded-full border border-paper-soft bg-paper-deep"
      >
        <div className="absolute inset-y-0 start-0 jade-face transition-all" style={{ width: `${String((Math.min(debt.raisable, span) / span) * 100)}%` }} />
        <div className="absolute inset-y-0 start-0 gold-face transition-all" style={{ width: `${String((Math.min(cash, span) / span) * 100)}%` }} />
        <div className="absolute inset-y-0 w-0.5 bg-crimson" style={{ insetInlineStart: `${String((debt.amount / span) * 100)}%` }} />
      </div>
      <p className="text-12 leading-tight text-paper-soft">
        {'لو تبيع وترهن كلشي تجمع '}
        <bdi className="font-decree text-14 text-paper-ink">{debt.raisable}</bdi>
      </p>
      <div className="flex gap-2">
        <Button
          size="lg"
          className="flex-2 px-2"
          onClick={() => {
            sheets.open({ kind: 'portfolio' })
          }}
        >
          <Folder />
          بيع وارهن
        </Button>
        {view.can.bankrupt && (
          <Button size="lg" variant="crimson" className="flex-1 px-2" onClick={() => void goBankrupt()}>
            <Skull />
            أفلس
          </Button>
        )}
      </div>
    </m.div>
  )
}
