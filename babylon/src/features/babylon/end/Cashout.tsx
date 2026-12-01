import { m } from 'framer-motion'
import type { RunView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { Coin } from '../art/props'

/** A beaten trial's pay, line by line on a clay tablet, and the key that takes it. */
export function Cashout({ run, busy }: { run: RunView; busy: boolean }) {
  const r = run.rewards
  if (!r) return null
  const rows: [string, number][] = [
    [run.trial === 2 ? 'غلبت حارس البوابة' : 'عبرت الحرس', r.trial],
    [`لعبات باقية`, r.plays],
    ['فايدة الفضة اللي عندك', r.interest],
    ['التاجر', r.seals],
  ]
  return (
    <m.section
      aria-label="الأجر"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
      className="mx-auto flex w-full max-w-sm flex-col gap-3 rounded-sheet border-3 border-gold-deep paper-face p-4 shadow-court"
    >
      <h2 className="text-center font-decree text-28 leading-tight">الأجر</h2>
      <ul className="flex flex-col gap-1.5">
        {rows
          .filter(([, n]) => n > 0)
          .map(([label, n], i) => (
            <li key={label} style={{ animationDelay: `${String(150 + i * 140)}ms` }} className="flex animate-rise-in items-center justify-between border-b border-paper-soft/30 pb-1 text-15 font-semibold">
              <span>{label}</span>
              <span dir="ltr" className="flex items-center gap-1 font-num text-18 font-bold">
                {`+${String(n)}`}
                <Coin className="size-5" />
              </span>
            </li>
          ))}
      </ul>
      <Button
        size="xl"
        disabled={busy}
        onClick={() => {
          realtime.act({ type: 'collect' })
        }}
        className="h-14 rounded-sheet border-3 border-paper-ink font-decree text-24 shadow-key"
      >
        <Coin className="size-6" />
        {`استلم ${String(r.total)}`}
      </Button>
    </m.section>
  )
}
