import { useState } from 'react'
import { Check, Eye } from 'lucide-react'
import { ROLES } from '@shared/data/mafia-roles'
import type { MafiaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { haptic } from '@/lib/miniapp'
import { FlipCard } from '../../cards/FlipCard'
import { Dock } from '../Dock'
import { WaitLine } from '../WaitLine'
import { Partners } from './Partners'

interface Props {
  view: MafiaView
  onSeen: () => void
}

/**
 * The deal: your card face down in the middle of the screen. A tap turns it
 * over (cover the screen first), what it does and who is in on it with you;
 * «حفظت دوري» turns it back and tells the host you are ready.
 */
export function RevealScreen({ view, onSeen }: Props) {
  const [open, setOpen] = useState(false)
  const flip = () => {
    haptic(open ? 'select' : 'medium')
    setOpen((o) => !o)
  }
  return (
    <section className="relative z-10 flex flex-1 flex-col items-center gap-4 px-4 pt-2">
      <h2 className="text-center font-display text-32 leading-tight text-chalk night-lift short:text-28">{open ? 'هذا دورك' : 'دورك جاهز'}</h2>
      <button type="button" onClick={flip} aria-label={open ? 'اقلب الورقة' : 'اكشف دوري'} className="rounded-card outline-none focus-visible:ring-3 focus-visible:ring-lamp">
        <FlipCard role={view.role} faceUp={open} className="w-56 short:w-44" />
      </button>
      {open ? (
        <div className="flex animate-rise-in flex-col items-center gap-3">
          <p className="max-w-72 text-center text-15 leading-relaxed text-chalk-soft">{ROLES[view.role].brief}</p>
          <Partners names={view.partners} />
        </div>
      ) : (
        <p className="text-center text-15 text-chalk-soft">{view.seen ? 'تگدر تشوف دورك بأي وقت من العين اللي فوق' : 'غطّي الشاشة بإيدك، ودوس على الورقة'}</p>
      )}
      <Dock className="w-full">
        {view.seen ? (
          <WaitLine count={view.waiting} />
        ) : open ? (
          <Button
            size="xl"
            onClick={() => {
              setOpen(false)
              onSeen()
            }}
          >
            <Check />
            حفظت دوري
          </Button>
        ) : (
          <Button size="xl" onClick={flip}>
            <Eye />
            اكشف دوري
          </Button>
        )}
      </Dock>
    </section>
  )
}
