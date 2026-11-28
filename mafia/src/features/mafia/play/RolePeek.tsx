import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Eye } from 'lucide-react'
import { ROLES } from '@shared/data/mafia-roles'
import type { MafiaView } from '@shared/protocol'
import { Button } from '@/components/ui/button'
import { FlipCard } from '../cards/FlipCard'
import { Notes } from './reveal/Notes'
import { Partners } from './reveal/Partners'

const SHOWN_MS = 5000

/**
 * The eye on the bar: a look at your own card any time in the game, covering the whole
 * screen until a tap (or five seconds) puts it away again.
 */
export function RolePeek({ view }: { view: MafiaView }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => {
      setOpen(false)
    }, SHOWN_MS)
    return () => {
      window.clearTimeout(t)
    }
  }, [open])

  return (
    <>
      <Button
        variant="night"
        size="icon"
        aria-label="شوف دوري"
        onClick={() => {
          setOpen(true)
        }}
      >
        <Eye />
      </Button>
      {open &&
        createPortal(
          <button
            type="button"
            aria-label="خبّي دوري"
            onClick={() => {
              setOpen(false)
            }}
            className="fixed inset-0 z-60 flex h-full w-full animate-fade-in flex-col items-center justify-center gap-4 bg-night-dark/95 px-8 pb-safe-6"
          >
            <FlipCard role={view.role} faceUp className="w-56 animate-pop" />
            <p className="max-w-72 text-center text-15 leading-relaxed text-chalk-soft">{ROLES[view.role].brief}</p>
            <Partners names={view.partners} />
            <Notes notes={view.notes} />
            <span className="text-13 text-chalk-faint">دوس بأي مكان حتى تخبّيه</span>
          </button>,
          document.body,
        )}
    </>
  )
}
