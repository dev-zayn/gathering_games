import type { ReactNode } from 'react'
import { m, useDragControls, useReducedMotion } from 'framer-motion'
import { ChevronRight, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Props {
  title: ReactNode
  onClose: () => void
  /** A back key returning to the sheet this one came from. */
  onBack?: () => void
  /** Pinned under the paper, where the thumb is: the send key. */
  footer?: ReactNode
  /** Under the title, over the paper: the segmented keys. */
  head?: ReactNode
  children: ReactNode
  /** Fill the whole sheet's height, even with little in it. */
  tall?: boolean
  /** The paper's own classes. */
  paperClass?: string
  /** No paper: keys and switches on the slab's own lapis (the front door's set-ups). */
  bare?: boolean
}

/**
 * Every sheet of the game: a lapis slab that slides up from the dock with a paper
 * document inside. Drag the strap down to put it away. Not modal: the urgent
 * key and an auction stay under the thumb above it.
 */
export function SlabSheet({ title, onClose, onBack, footer, head, children, tall, paperClass, bare }: Props) {
  const still = useReducedMotion()
  const drag = useDragControls()
  return (
    <Dialog.Root
      open
      modal={false}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <m.button
        type="button"
        aria-label="سكّر"
        tabIndex={-1}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 cursor-default bg-palace/55"
      />
      <Dialog.Content
        asChild
        aria-describedby={undefined}
        // The sheet itself takes the focus, not its first key: no ring on the close key.
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          if (e.currentTarget instanceof HTMLElement) e.currentTarget.focus()
        }}
        onInteractOutside={(e) => {
          e.preventDefault()
        }}
      >
        <m.div
          drag="y"
          dragControls={drag}
          dragListener={false}
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0, bottom: 0.9 }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 90 || info.velocity.y > 600) onClose()
          }}
          initial={still ? { opacity: 0 } : { y: '100%' }}
          animate={still ? { opacity: 1 } : { y: 0 }}
          exit={still ? { opacity: 0 } : { y: '100%' }}
          transition={{ type: 'spring', stiffness: 380, damping: 36 }}
          className={cn('palace-ground fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-sheet max-w-md flex-col rounded-t-sheet border-t-3 border-gold-deep shadow-court outline-none', tall && 'h-dvh')}
        >
          <div
            className="flex shrink-0 touch-none flex-col"
            onPointerDown={(e) => {
              drag.start(e)
            }}
          >
            <span aria-hidden className="mx-auto mt-2 h-1.5 w-12 rounded-full gold-face shadow-key" />
            <div className="flex min-h-12 items-center gap-1 px-2 pt-0.5">
              {onBack && (
                <Button variant="ghost" size="icon" aria-label="رجوع" onClick={onBack} onPointerDown={(e) => { e.stopPropagation() }}>
                  <ChevronRight />
                </Button>
              )}
              <Dialog.Title className="min-w-0 flex-1 truncate ps-2 font-decree text-22 leading-tight font-normal text-ink">{title}</Dialog.Title>
              <Button variant="ghost" size="icon" aria-label="سكّر" onClick={onClose} onPointerDown={(e) => { e.stopPropagation() }}>
                <X />
              </Button>
            </div>
          </div>
          {head && <div className="shrink-0 px-3 pb-2">{head}</div>}
          <div
            className={cn(
              'min-h-0 flex-1 overflow-y-auto overscroll-contain',
              bare ? 'px-4 pt-1 pb-4' : 'mx-2 rounded-t-card border-x border-t border-paper-deep paper-face',
              !footer && 'pb-safe-3',
              paperClass,
            )}
          >
            {children}
          </div>
          {footer && <div className="shrink-0 border-t-2 border-gold-deep px-3 pt-2 pb-safe-3">{footer}</div>}
        </m.div>
      </Dialog.Content>
    </Dialog.Root>
  )
}
