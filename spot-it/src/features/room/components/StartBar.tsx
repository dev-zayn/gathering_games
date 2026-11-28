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

/** The lobby's bottom key, where the thumb is: the host starts; everyone else waits for them. */
export function StartBar({ isHost, present, min, onStart, disabled = false }: Props) {
  const short = Math.max(0, min - present)
  return (
    <div className="sticky bottom-0 z-30 -mx-4 mt-auto flex flex-col gap-2 bg-linear-to-t from-jute via-jute/95 to-transparent px-4 pt-6 pb-safe-4">
      {short > 0 && (
        <p className="text-center font-sign text-17 text-sumac">
          {short === 1 ? 'تحتاجون لاعب واحد بعد' : `تحتاجون ${String(short)} لاعبين بعد`}
        </p>
      )}
      {isHost ? (
        <Button size="xl" disabled={short > 0 || disabled} onClick={onStart}>
          <Play />
          يلا نلعب
        </Button>
      ) : (
        <p className="rounded-card border-[2.5px] border-dashed border-ink/40 py-3 text-center font-sign text-20 text-ink-soft">
          ننتظر صاحب الغرفة يبدأ…
        </p>
      )}
    </div>
  )
}
