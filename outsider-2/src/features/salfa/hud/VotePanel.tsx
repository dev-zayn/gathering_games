import type { SalfaView } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { realtime } from '@/lib/realtime/connection'
import { cn } from '@/lib/utils'
import { nameFor, playerOf } from '../lib/players'
import { pickStore, usePick, voteKey } from '../stage/pick-store'
import { DockFrame } from './DockFrame'
import { MiniFace } from './MiniFace'

interface Props {
  view: SalfaView
  me: string
}

/** The vote: a face to point at, here or on the rug; changed as often as wanted until the clock or the last vote. */
export function VotePanel({ view, me }: Props) {
  const key = voteKey(view.hand, view.runoff)
  const picked = usePick(key)
  const dealt = view.players.filter((p) => p.dealt)
  const cast = dealt.filter((p) => p.voted).length
  const title = view.runoff ? 'تعادل! بين هذولي بس' : 'منو برا السالفة؟'
  return (
    <DockFrame>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-display text-22 leading-tight text-pome">{title}</h2>
        <span dir="ltr" className="font-display text-13 text-ink-faint">{`${String(cast)}/${String(dealt.length)}`}</span>
      </div>
      {view.can.vote ? (
        <>
          <div className="grid grid-cols-3 gap-2">
            {view.can.voteFor.map((id) => {
              const p = playerOf(view, id)
              const on = picked === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    haptic('select')
                    pickStore.set(key, id)
                    realtime.act({ type: 'vote', target: id })
                  }}
                  className={cn(
                    'flex min-h-11 items-center gap-1.5 rounded-control border-[2.5px] border-ink px-1.5 py-1 shadow-sticker-sm transition active:translate-y-0.5',
                    on ? 'bg-pome text-paper' : 'bg-paper text-ink',
                  )}
                >
                  <MiniFace look={p?.look ?? 0} mood={on ? 'sweat' : 'calm'} className="size-8" />
                  <span className="min-w-0 truncate text-13 font-bold">{p?.name ?? '؟'}</span>
                </button>
              )
            })}
          </div>
          <p className="text-12 text-ink-faint">
            {picked ? `صوّتت على ${nameFor(view, picked, me)}. تگدر تغيّر لحد ما يخلص الوقت.` : 'اضغط على وجهه هنا أو بالزولية.'}
          </p>
        </>
      ) : (
        <p className="py-2 text-center text-14 text-ink-soft">{view.card ? 'ما عندك أحد تصوّت عليه بهالتصويت' : 'تتفرج على التصويت'}</p>
      )}
    </DockFrame>
  )
}
