import type { RoomView } from '@shared/protocol'
import { cn } from '@/lib/utils'
import { Mugshot } from '../../cards/Mugshot'
import { lookByName } from '../../lib/seats'

interface Props {
  room: RoomView
  name: string
  isMafia: boolean
  className?: string
}

/** The detective's answer for tonight: a manila folder, the photograph clipped in, the stamp across it. */
export function CaseFile({ room, name, isMafia, className }: Props) {
  return (
    <article className={cn('relative mx-auto w-full max-w-72 animate-slap', className)}>
      <span className="ms-4 block w-fit rounded-t-control border-2 border-b-0 border-ink bg-manila px-3 pt-0.5 font-display text-15 leading-snug text-ink">ملف سرّي</span>
      <div className="flex items-center gap-3 rounded-card rounded-ss-none border-2 border-ink bg-manila p-3 text-ink shadow-paper">
        <Mugshot look={lookByName(room, name)} name={name} className="w-24 shrink-0 -rotate-3" />
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-13 text-ink-soft">حققت بـ</span>
          <span className="truncate font-display text-24 leading-tight">{name}</span>
          <span
            className={cn(
              'w-fit -rotate-6 animate-stamp rounded-control border-4 px-2 pt-0.5 font-display text-28 leading-snug animation-delay-300',
              isMafia ? 'border-blood text-blood' : 'border-doctor-deep text-doctor-deep',
            )}
          >
            {isMafia ? 'مافيا!' : 'بريء'}
          </span>
        </div>
      </div>
    </article>
  )
}
