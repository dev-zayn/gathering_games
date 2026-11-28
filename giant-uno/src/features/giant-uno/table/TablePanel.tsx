import type { ReactNode } from 'react'
import { m } from 'framer-motion'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  title: string
  children: ReactNode
  /** A way back out; none when the decision has to be made (a first card's colour, a Draw Four). */
  onClose?: () => void
  /** Dim the table behind it: a decision, not a look. */
  dim?: boolean
}

/** A decision rising over the bottom of the table: a cream panel on an ink outline, the table still in sight. */
export function TablePanel({ title, children, onClose, dim = true }: Props) {
  return (
    <>
      {dim && <div aria-hidden className="fixed inset-0 z-40 animate-in bg-ink/45 fade-in-0" />}
      <m.section
        role="dialog"
        aria-label={title}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-sheet max-w-md flex-col gap-4 overflow-y-auto rounded-t-sheet border-2 border-b-0 border-ink bg-cream px-5 pt-4 pb-safe-6 text-ink"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-28 leading-tight">{title}</h2>
          {onClose && (
            <Button variant="ghost" size="icon" aria-label="رجوع" onClick={onClose}>
              <X />
            </Button>
          )}
        </div>
        {children}
      </m.section>
    </>
  )
}
