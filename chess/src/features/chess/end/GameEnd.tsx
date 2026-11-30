import { m } from 'framer-motion'
import { DoorOpen, RotateCcw, ScrollText, Trophy, Undo2 } from 'lucide-react'
import type { ChessView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { playSolo, realtime, useRealtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { PieceArt } from '../art/pieces'
import { Crown } from '../art/props'
import { resultWords } from '../lib/result-words'
import { sheets } from '../sheets/sheets-store'

interface Props {
  view: ChessView
  isHost: boolean
  busy: boolean
}

/**
 * The game decided: a card rises over the keys, the board left in sight above it with the
 * beaten king on its side. What it was, why, and the way on.
 */
export function GameEnd({ view, isHost, busy }: Props) {
  const { solo } = useRealtime()
  if (view.phase !== 'over' || busy || !view.result) return null
  const words = resultWords(view)
  const winner = view.result.winner
  return (
    <m.section
      aria-label="النتيجة"
      initial={{ y: '110%' }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-sheet border-t-3 border-gold-deep wood-face px-4 pt-3 pb-safe-3 shadow-court"
    >
      <div className="flex items-center gap-3">
        <span className="relative grid h-16 w-20 shrink-0 place-items-center">
          {winner ? (
            <>
              <PieceArt type="k" color={winner} className="size-16" />
              <Crown className="absolute -top-3 size-7" />
            </>
          ) : (
            <span dir="ltr" className="flex">
              <PieceArt type="k" color="w" className="-me-4 size-12 -rotate-6" />
              <PieceArt type="k" color="b" className="size-12 rotate-6" />
            </span>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className={cn('font-decree text-32 leading-tight', words.mine === 'lose' ? 'text-ink-soft' : 'text-gold-lit')}>{words.title}</h2>
          <p className="text-14 leading-snug text-ink-soft">{words.line}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Button variant="outline" size="lg" aria-label="النقلات" className="px-3" onClick={() => { sheets.open({ kind: 'moves' }) }}>
          <ScrollText />
        </Button>
        {solo ? (
          <>
            {view.can.undo && (
              <Button variant="outline" size="lg" className="px-3" onClick={() => { realtime.act({ type: 'undo' }) }}>
                <Undo2 />
                رجّع
              </Button>
            )}
            <Button variant="outline" size="lg" aria-label="رجوع" className="px-3" onClick={() => void realtime.finish()}>
              <DoorOpen />
            </Button>
            <Button size="lg" className="flex-1 font-decree text-18" onClick={() => { playSolo(view.options) }}>
              <RotateCcw />
              مرة ثانية
            </Button>
          </>
        ) : isHost ? (
          <Button size="lg" className="flex-1 font-decree text-18" onClick={() => void realtime.finish()}>
            <Trophy />
            النتائج
          </Button>
        ) : (
          <p className="flex-1 self-center text-center text-14 font-semibold text-ink-soft">ننتظر صاحب الغرفة…</p>
        )}
      </div>
    </m.section>
  )
}
