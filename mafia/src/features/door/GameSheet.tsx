import type { ReactNode } from 'react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'

interface Props {
  title: string
  /** Read by a screen reader under the title. */
  description: string
  children: ReactNode
  onClose: () => void
}

/** Every sheet of the front door: a sheet of newsprint sliding up from the bottom, the city still in sight above it. */
export function GameSheet({ title, description, children, onClose }: Props) {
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
