import { Layers } from 'lucide-react'
import { ActionBar } from '@/components/layout/ActionBar'
import { Button } from '@/components/ui/button'

interface Props {
  isHost: boolean
  /** Online players in the room. */
  present: number
  min: number
  max: number
  onStart: () => void
  /** The set-up can't start yet (no category switched on). */
  disabled?: boolean
}

/** The lobby's bottom key: the host deals the cards; the others wait for them. */
export function StartBar({ isHost, present, min, max, onStart, disabled = false }: Props) {
  const short = Math.max(0, min - present)
  const over = Math.max(0, present - max)
  return (
    <ActionBar className="flex-col items-stretch gap-2">
      {short > 0 && <p className="text-center text-13 font-semibold text-pome">{short === 1 ? 'تحتاجون لاعب واحد بعد' : `تحتاجون ${String(short)} لاعبين بعد`}</p>}
      {over > 0 && <p className="text-center text-13 font-semibold text-pome">{`الزولية تاخذ ${String(max)} بالأكثر: لازم يطلع ${String(over)}`}</p>}
      {disabled && isHost && <p className="text-center text-13 font-semibold text-pome">فعّل سالفة وحدة على الأقل</p>}
      {isHost ? (
        <Button size="xl" disabled={short > 0 || over > 0 || disabled} onClick={onStart}>
          <Layers />
          وزّع الأوراق
        </Button>
      ) : (
        <p className="py-3 text-center font-display text-16 text-ink-soft">ننتظر صاحب الغرفة يوزّع الأوراق…</p>
      )}
    </ActionBar>
  )
}
