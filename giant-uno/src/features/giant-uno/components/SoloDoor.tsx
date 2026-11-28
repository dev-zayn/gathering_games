import { Bot } from 'lucide-react'
import { PixelTag } from '@/components/game/PixelTag'
import { Button } from '@/components/ui/button'
import { useSoloBest } from '@/lib/solo/solo-score'

interface Props {
  /** The main key on this door: outside گعدة it is the only game there is. */
  main: boolean
  onOpen: () => void
}

/** The front door's way to play alone: computer players at the table, on this phone, no room. */
export function SoloDoor({ main, onOpen }: Props) {
  const best = useSoloBest()
  return (
    <section className="flex flex-col gap-3 rounded-card border-2 border-hairline bg-card p-4 shadow-pixel">
      <Button size={main ? 'xl' : 'lg'} variant={main ? 'default' : 'neon'} onClick={onOpen}>
        <Bot />
        ضد الكمبيوتر
      </Button>
      <p className="text-center text-14 text-ink-soft">تلعب وحدك ويا لاعبين كمبيوتر، على هالموبايل وبلا غرفة.</p>
      {best !== null && (
        <p className="flex items-center justify-center gap-2 text-13 text-ink-faint">
          أعلى نقاطك
          <PixelTag className="text-coin">{String(best)}</PixelTag>
        </p>
      )}
    </section>
  )
}
