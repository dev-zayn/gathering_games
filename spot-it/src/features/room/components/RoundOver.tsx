import { Crown, DoorOpen } from 'lucide-react'
import type { RoomView } from '@shared/protocol'
import { Board } from '@/components/souq/Board'
import { TinSign } from '@/components/souq/TinSign'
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
    <div className="flex flex-1 flex-col gap-4 pt-2">
      <div className="flex justify-center">
        <TinSign className="animate-slap text-40">خلصت الجولة</TinSign>
      </div>
      {rows.length > 0 && (
        <Board className="p-2">
          <ol className="flex flex-col">
            {rows.map((r) => (
              <li
                key={r.player}
                className={cn(
                  'flex min-h-12 items-center gap-3 rounded-control px-3 font-sign text-20',
                  r.player === room?.you && 'bg-turmeric-soft',
                )}
              >
                <span dir="ltr" className={cn('w-7 text-center', r.rank === 1 ? 'text-brass-deep' : 'text-ink-faint')}>
                  {r.rank === 1 ? <Crown aria-label="الأول" className="mx-auto size-5" /> : String(r.rank ?? '-')}
                </span>
                <span className="flex-1 truncate">{nameOf(r.player)}</span>
                <span dir="ltr" className="text-sumac">
                  {String(r.score)}
                </span>
              </li>
            ))}
          </ol>
        </Board>
      )}
      <Button size="xl" className="mt-auto" onClick={() => { realtime.close() }}>
        <DoorOpen />
        رجوع للغرفة
      </Button>
    </div>
  )
}
