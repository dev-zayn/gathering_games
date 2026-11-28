import type { ReactNode } from 'react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { closeSheet } from './sheets-store'

interface Props {
  title: string
  /** Read by a screen reader under the title. */
  description: string
  children: ReactNode
  /** Who puts it away: the game's one open sheet by default, the front door's own state there. */
  onClose?: () => void
}

/** Every sheet of the game: a paper sticker sliding up from the bottom, the room still in sight above it. */
export function PaperSheet({ title, description, children, onClose = closeSheet }: Props) {
  return (
    <Sheet
      open
      onOpenChange={(o) => {
        if (!o) onClose()
      }}
    >
      <SheetContent side="bottom" className="gap-3">
        <SheetHeader className="p-0 text-start">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription className="sr-only">{description}</SheetDescription>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  )
}
