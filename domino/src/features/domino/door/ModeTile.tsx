import type { ReactNode } from 'react'
import { m } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { RISE } from './door-motion'

interface Props {
  title: string
  note: string
  /** Sits on the tile's top edge, half out of it. */
  art: ReactNode
  onClick: () => void
  /** Three in a row: smaller words. */
  narrow?: boolean
}

/** A second way to play: a green enamel tile with an amber rim and its picture on top. */
export function ModeTile({ title, note, art, onClick, narrow }: Props) {
  return (
    <m.div variants={RISE} className="flex pt-7 short:pt-5">
      <Button
        variant="outline"
        onClick={onClick}
        className="group/tile relative h-auto min-h-24 w-full flex-col justify-end gap-0.5 rounded-sheet border-2 border-gold-deep wood-face px-2 pt-10 pb-3 short:min-h-20 short:pt-8 short:pb-2 whitespace-normal shadow-key active:translate-y-0.5 active:shadow-key-pressed"
      >
        <span aria-hidden className="pointer-events-none absolute inset-x-0 -top-8 mx-auto size-16 short:-top-6 short:size-13 transition-transform group-active/tile:scale-95">
          {art}
        </span>
        <span className={narrow ? 'font-decree text-15 leading-tight whitespace-nowrap text-gold-lit' : 'font-decree text-18 leading-tight text-gold-lit'}>{title}</span>
        <span className={narrow ? 'text-10 leading-snug font-medium text-ink-soft' : 'text-11 leading-snug font-medium text-ink-soft'}>{note}</span>
      </Button>
    </m.div>
  )
}
