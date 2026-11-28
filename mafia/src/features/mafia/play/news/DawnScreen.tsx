import { useEffect } from 'react'
import { Sun } from 'lucide-react'
import type { MafiaView, RoomView } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { CrimeScene } from '../../art/CrimeScene'
import { myName } from '../../lib/seats'
import { CaseFile } from '../pick/CaseFile'
import { HostNext } from '../HostNext'
import { Newspaper } from './Newspaper'

interface Props {
  view: MafiaView
  room: RoomView
  isHost: boolean
  onNext: () => void
}

/**
 * Morning: the paper spins in with what the night did (a body, a save, or
 * nothing), then the host calls the town to the vote. The detective's phone
 * keeps last night's file under it: the night may have ended on their pick.
 */
export function DawnScreen({ view, room, isHost, onNext }: Props) {
  const dawn = view.dawn
  const victim = dawn?.victim ?? null
  useEffect(() => {
    haptic(victim ? 'long' : 'short')
  }, [victim])

  const edition = `العدد ${String(view.night)} · الصبح`
  const you = victim !== null && victim === myName(room)

  return (
    <section className="relative z-10 flex flex-1 flex-col gap-4 px-4 pt-3">
      <div className="flex flex-1 flex-col justify-center">
        {victim ? (
          <div className="animate-shake animation-delay-900">
            <Newspaper edition={edition} headline={`مقتل ${victim}!`} tone="blood" photo={<CrimeScene scene="body" />}>
              {you ? 'المافيا اختاروك البارحة. هسه تتفرّج بصمت.' : 'المافيا ضربت بالليل. منو بيناتنا سوّاها؟'}
            </Newspaper>
          </div>
        ) : dawn?.saved ? (
          <Newspaper edition={edition} headline="نجاة بآخر لحظة!" photo={<CrimeScene scene="saved" />}>
            الطبيب وصل قبل المافيا، ومحد مات البارحة.
          </Newspaper>
        ) : (
          <Newspaper edition={edition} headline="ليلة هادئة" photo={<CrimeScene scene="quiet" />}>
            محد مات البارحة. بس المافيا بعدهم بيناتنا.
          </Newspaper>
        )}
        {view.check && <CaseFile room={room} name={view.check.name} isMafia={view.check.isMafia} className="mt-4" />}
      </div>
      <HostNext isHost={isHost} onNext={onNext}>
        <Sun />
        للتصويت
      </HostNext>
    </section>
  )
}
