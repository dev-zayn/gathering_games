import { Vote } from 'lucide-react'
import type { MafiaView, RoomView } from '@shared/protocol'
import { ClosedEyes } from '../../art/ClosedEyes'
import { Dock } from '../Dock'
import { WaitLine } from '../WaitLine'
import { CaseFile } from './CaseFile'

/**
 * Your move is made: by night eyes shut until the town wakes (the detective
 * reads tonight's file first), by day your vote is in the box. Either way, how
 * many the hour still waits on.
 */
export function DoneScreen({ view, room }: { view: MafiaView; room: RoomView }) {
  const night = view.phase === 'night'
  return (
    <section className="relative z-10 flex flex-1 flex-col items-center gap-5 px-4 pt-4">
      {night && view.check && <CaseFile room={room} name={view.check.name} isMafia={view.check.isMafia} />}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        {night ? <ClosedEyes className="w-40 animate-pop" /> : <Vote aria-hidden className="size-16 animate-pop text-lamp" />}
        <h2 className="font-display text-32 leading-tight text-chalk night-lift">{night ? 'غمّض عيونك…' : 'صوتك وصل'}</h2>
        <p className="max-w-72 text-15 leading-relaxed text-chalk-soft">{night ? 'نزّل الموبايل وخلّي وجهك هادي. الصبح تطلع الجريدة.' : 'محد يعرف لمن صوّتت. ننتظر الباقين.'}</p>
      </div>
      <Dock className="w-full">
        <WaitLine count={view.waiting} />
      </Dock>
    </section>
  )
}
