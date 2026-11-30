import { Swords } from 'lucide-react'
import { ActionBar } from '@/components/layout/ActionBar'
import { Button } from '@/components/ui/button'

interface Props {
  isHost: boolean
  /** Online players in the room. */
  present: number
  min: number
  max: number
  onStart: () => void
}

/** The lobby's bottom key: the host sets the pieces out; the other waits for them. */
export function StartBar({ isHost, present, min, max, onStart }: Props) {
  const short = Math.max(0, min - present)
  const over = Math.max(0, present - max)
  return (
    <ActionBar className="flex-col items-stretch gap-2">
      {short > 0 && <p className="text-center text-13 font-semibold text-crimson-lit">ننتظر خصمك يدخل الغرفة</p>}
      {over > 0 && <p className="text-center text-13 font-semibold text-crimson-lit">{`الشطرنج لاثنين بس: لازم يطلع ${String(over)}`}</p>}
      {isHost ? (
        <Button size="xl" className="font-decree text-22" disabled={short > 0 || over > 0} onClick={onStart}>
          <Swords />
          صفّ القطع
        </Button>
      ) : (
        <p className="py-3 text-center text-15 font-semibold text-ink-soft">ننتظر صاحب الغرفة يصفّ القطع…</p>
      )}
    </ActionBar>
  )
}
