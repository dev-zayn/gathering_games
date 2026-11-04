import { Coins } from 'lucide-react'
import { ActionBar } from '@/components/layout/ActionBar'
import { Button } from '@/components/ui/button'

interface Props {
  isHost: boolean
  /** Online players in the room. */
  present: number
  /** Computer players the host set: they count as players. */
  bots?: number
  min: number
  max: number
  onStart: () => void
}

/** The lobby's bottom key: the host deals the money; the others wait for them. Computer players count toward the table. */
export function StartBar({ isHost, present, bots = 0, min, max, onStart }: Props) {
  const seated = present + bots
  const short = Math.max(0, min - seated)
  const over = Math.max(0, seated - max)
  return (
    <ActionBar className="flex-col items-stretch gap-2">
      {short > 0 && <p className="text-center text-13 font-semibold text-crimson-lit">ننتظر لاعب ثاني يدخل، لو زيد الحاسبة</p>}
      {over > 0 && <p className="text-center text-13 font-semibold text-crimson-lit">{`البورد ياخذ ${String(max)} بالأكثر: لازم يطلع ${String(over)}`}</p>}
      {isHost ? (
        <Button size="xl" className="font-decree text-22 font-normal" disabled={short > 0 || over > 0} onClick={onStart}>
          <Coins />
          وزّع الفلوس
        </Button>
      ) : (
        <p className="py-3 text-center text-15 font-semibold text-ink-soft">ننتظر صاحب الغرفة يوزّع الفلوس…</p>
      )}
    </ActionBar>
  )
}
