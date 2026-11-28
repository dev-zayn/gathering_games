import { Crown, DoorOpen } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import type { Result } from '@/lib/gathering/bridge'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'

interface Props {
  room: RoomView | null
  results: Result[] | null
}

/** The round is over: the standings as گعدة ranked them, and the way back to the room. */
export function RoundOver({ room, results }: Props) {
  const nameOf = (id: string) => room?.players.find((p) => p.id === id)?.name ?? '؟'
  const rows = [...(results ?? [])].sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0))
  return (
    <div className="flex flex-1 flex-col gap-4">
      <h1 className="animate-celebrate pt-4 text-center font-display text-56 leading-tight text-gold ink-outline">خلصت الجولة</h1>
      {rows.length > 0 && (
        <ol className="flex flex-col rounded-card border-2 border-ink bg-cream px-3 py-1 text-ink shadow-hard-lg">
          {rows.map((r) => (
            <li key={r.player} className={cn('flex min-h-12 items-center gap-3 border-b-2 border-divider last:border-b-0', r.player === room?.you && 'font-semibold')}>
              <span className="w-7 text-center font-display text-20">{r.rank === 1 ? <Crown aria-label="الأول" className="mx-auto size-5 text-gold-deep" /> : String(r.rank ?? '-')}</span>
              <span className="flex-1 truncate font-display text-20 leading-snug">{r.player === room?.you ? 'إنت' : nameOf(r.player)}</span>
              <span className="font-display text-20">{String(r.score)}</span>
            </li>
          ))}
        </ol>
      )}
      <Button
        size="xl"
        className="mt-auto"
        onClick={() => {
          realtime.close()
        }}
      >
        <DoorOpen />
        رجوع للغرفة
      </Button>
    </div>
  )
}
