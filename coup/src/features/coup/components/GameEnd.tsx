import { ChevronsLeft, Trophy } from 'lucide-react'
import type { CoupView } from '@shared/protocol'
import { Crown } from '@/components/art/Crown'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { GoldLeaf } from './GoldLeaf'

interface Props {
  view: CoupView
  me: string
  isHost: boolean
  now: number
}

/**
 * A game decided, over the table: the crown drops on the last one
 * standing, gold leaf falls, and the round's tally of games shows. Between
 * games the next deals itself (or at once on the host's «يلا الجاية»); at
 * the round's end the host shows گعدة's results.
 */
export function GameEnd({ view, me, isHost, now }: Props) {
  const winner = view.seats.find((s) => s.id === view.winner)
  const over = view.phase === 'over'
  const mine = view.winner === me
  const secs = Math.max(0, Math.ceil((view.until - now) / 1000))
  const title = over ? (mine ? 'إنت تحكم البلد!' : `${winner?.name ?? '؟'} يحكم البلد`) : mine ? 'ربحت هاللعبة!' : `${winner?.name ?? '؟'} ربح هاللعبة`
  const rows = [...view.seats].sort((a, b) => b.wins - a.wins)
  return (
    // It waits for the last card to fall before it covers the table.
    <div className="fixed inset-0 z-50 grid animate-rise-in place-items-center bg-palace/80 p-5 backdrop-blur-xs animation-delay-1400">
      {mine && <GoldLeaf after={1600} />}
      <div className="relative flex w-full max-w-80 animate-lay-down flex-col items-center gap-3 rounded-sheet border border-gold/45 bg-velvet-raised px-5 pt-6 pb-5 text-center shadow-court animation-delay-1500">
        <Crown className="w-20 animate-crown drop-shadow-lg animation-delay-1700" />
        <p className={cn('animate-celebrate font-decree animation-delay-1900 text-32 leading-tight font-bold', mine ? 'text-gold-lit' : 'text-ink')}>{title}</p>
        {view.options.wins > 1 && (
          <ol className="flex w-full flex-col border-t border-hairline pt-2">
            {rows.map((s) => (
              <li key={s.id} className="flex min-h-9 items-center gap-2">
                <span className={cn('flex-1 truncate text-start text-14', s.you ? 'font-bold text-gold-lit' : 'text-ink-soft')}>{s.name}</span>
                <span className="flex gap-0.5" aria-label={`${String(s.wins)} من ${String(view.options.wins)}`}>
                  {Array.from({ length: view.options.wins }, (_, i) => (
                    <Crown key={`w-${String(i)}`} className={cn('w-4', i >= s.wins && 'opacity-15 grayscale')} />
                  ))}
                </span>
              </li>
            ))}
          </ol>
        )}
        {over ? (
          isHost ? (
            <Button size="xl" className="w-full" onClick={() => void realtime.finish()}>
              <Trophy />
              النتائج
            </Button>
          ) : (
            <p className="text-13 text-ink-faint">ننتظر صاحب الغرفة يعرض النتائج…</p>
          )
        ) : (
          <>
            <p className="text-13 text-ink-faint">{`اللعبة الجاية بعد ${String(secs)} ثانية`}</p>
            {isHost && (
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  realtime.act({ type: 'next' })
                }}
              >
                <ChevronsLeft />
                يلا الجاية
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
