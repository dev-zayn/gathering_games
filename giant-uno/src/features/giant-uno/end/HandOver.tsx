import type { ReactNode } from 'react'
import { DoorOpen, RotateCcw, Shuffle, Trophy } from 'lucide-react'
import { signed } from '@shared/data/deck'
import type { UnoView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { realtime, soloPlay } from '@/lib/realtime/connection'
import { CardFace } from '../cards/CardFace'
import { TableBar } from '../table/TableBar'
import { ResultRows } from './ResultRows'
import { SoloScore } from './SoloScore'

interface Props {
  view: UnoView
  isHost: boolean
  secs: number
  /** Against the computer: a won hand's score, and the game over plays again or goes back to the door. */
  solo?: boolean
  aside?: ReactNode
}

/** A hand is over: who went out (with the card they went out on) and for how much; then the next hand, or the game decided. */
export function HandOver({ view, isHost, secs, solo = false, aside }: Props) {
  const over = view.phase === 'over'
  const result = view.result
  const you = view.seats.find((s) => s.you)
  const won = over && !!you && view.winners.includes(you.name)
  const title = over ? (won ? 'فزت!' : 'خلصت اللعبة') : result?.you ? 'خلّصت ورقك!' : `${result?.winner ?? '؟'} خلّص ورقه!`
  return (
    <div className="flex flex-1 flex-col gap-3 px-3 pb-safe-4">
      <TableBar view={view} aside={aside} />
      <section className="flex flex-col items-center gap-2 pt-2 text-center">
        {view.top && (
          <div className="animate-slap">
            <CardFace card={view.top} className="w-24 -rotate-6 shadow-card" />
          </div>
        )}
        <h1 className="animate-celebrate font-display text-48 leading-tight text-gold ink-outline">{title}</h1>
        {result && (
          <p className="animate-badge-pop rounded-full border-2 border-ink bg-cream px-4 pt-0.5 font-display text-22 leading-snug text-ink shadow-hard">
            {`${signed(result.points)} نقطة`}
          </p>
        )}
        {over && !won && view.winners.length > 0 && <p className="font-display text-22 text-chalk">{`👑 ${view.winners.join(' و ')}`}</p>}
      </section>

      {solo && result?.you && <SoloScore hand={view.handNo} />}
      <ResultRows view={view} />

      <div className="mt-auto flex flex-col gap-2 pt-2">
        {over && solo ? (
          <>
            <Button
              size="xl"
              onClick={() => {
                soloPlay.again()
              }}
            >
              <RotateCcw />
              مرة ثانية
            </Button>
            <Button
              size="lg"
              variant="cream"
              onClick={() => {
                soloPlay.leave()
              }}
            >
              <DoorOpen />
              رجوع لباب اللعبة
            </Button>
          </>
        ) : over ? (
          isHost ? (
            <Button size="xl" onClick={() => void realtime.finish()}>
              <Trophy />
              النتائج
            </Button>
          ) : (
            <p className="text-center font-display text-17 text-chalk-soft">ننتظر صاحب الغرفة يعرض النتائج…</p>
          )
        ) : (
          <>
            <p className="text-center font-display text-17 text-chalk">{`اليد الجاية تتوزّع بعد ${String(secs)} ثانية`}</p>
            {isHost && (
              <Button
                size="lg"
                onClick={() => {
                  realtime.act({ type: 'next' })
                }}
              >
                <Shuffle />
                وزّع هسه
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
