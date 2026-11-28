import { Timer } from 'lucide-react'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import { usePersisted } from '@/lib/persisted-store'
import { seconds } from '../lib/format'
import { sprintBest } from '../sprint-store'

/**
 * The front door's game for one: ضد الساعة on this phone, no room, in گعدة
 * or in a plain browser alike. Shows the phone's best once there is one.
 */
export function SprintDoor({ onStart }: { onStart: () => void }) {
  const { best } = usePersisted(sprintBest)
  return (
    <section aria-labelledby="sprint-door" className="flex flex-col gap-3 rounded-card border-2 border-hairline bg-card p-4 shadow-pixel">
      <div className="flex items-center gap-2">
        <Timer aria-hidden className="size-5 text-neon" />
        <h2 id="sprint-door" className="font-display text-16 font-bold text-ink">
          العب لحالك
        </h2>
        <PixelTag className="ms-auto text-coin">TIME ATTACK</PixelTag>
      </div>
      <p className="text-14 leading-relaxed text-ink-soft">
        عشرين ورقة ضد الساعة: لگط الرمز المشترك بين ورقتك وورقة الكوم، وخلّص الكوم بأسرع وقت. الدوسة الغلط تجمّدك
        ثانيتين والساعة ما توگف.
      </p>
      {best !== null && (
        <p className="font-display text-14 font-bold text-coin">{`أحسن وقت إلك: ${seconds(best)} ثانية`}</p>
      )}
      <Button size="lg" variant="neon" onClick={onStart}>
        <Timer />
        ضد الساعة
      </Button>
    </section>
  )
}
