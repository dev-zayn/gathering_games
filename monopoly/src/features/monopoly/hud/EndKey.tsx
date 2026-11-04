import { m, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { realtime } from '@/lib/realtime/connection'

/** The turn's last word. */
export function EndKey() {
  const still = useReducedMotion()
  return (
    <m.div initial={still ? false : { scale: 0.7, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 20 }} className="w-full">
      <Button
        size="xl"
        className="w-full font-decree text-22 font-normal"
        onClick={() => {
          realtime.act({ type: 'end' })
        }}
      >
        <Check />
        خلّص دورك
      </Button>
    </m.div>
  )
}
