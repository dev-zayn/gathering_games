import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  isHost: boolean
  /** Online players in the room. */
  present: number
  min: number
  onStart: () => void
  disabled?: boolean
}

/** The lobby's bottom key: the host deals the roles; everyone else waits for them. */
export function StartBar({ isHost, present, min, onStart, disabled = false }: Props) {
  const short = Math.max(0, min - present)
  return (
    <div className="sticky bottom-0 z-30 -mx-4 mt-auto flex flex-col gap-2 bg-linear-to-t from-night-lit from-55% to-transparent px-4 pt-8 pb-safe-4">
      {short > 0 && (
        <p className="text-center font-display text-17 text-lamp">{short === 1 ? 'تحتاجون لاعب واحد بعد' : `تحتاجون ${String(short)} لاعبين بعد`}</p>
      )}
      {isHost ? (
        <Button size="xl" disabled={short > 0 || disabled} onClick={onStart}>
          <Play />
          وزّع الأدوار
        </Button>
      ) : (
        <p className="py-3 text-center font-display text-20 text-chalk">ننتظر صاحب الغرفة يوزّع الأدوار…</p>
      )}
    </div>
  )
}
