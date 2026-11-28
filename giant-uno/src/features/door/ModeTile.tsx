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
}

/** A second way in, half the width: cream card stock with its picture on top. */
export function ModeTile({ title, note, art, onClick }: Props) {
  return (
    <m.div variants={RISE} className="flex pt-8 short:pt-6">
      <Button
        variant="cream"
        onClick={onClick}
        className="group/tile relative h-auto min-h-24 w-full flex-col justify-end gap-1 rounded-card px-2 pt-10 pb-3 whitespace-normal shadow-hard-lg short:min-h-20 short:pt-8 short:pb-2"
      >
        <span aria-hidden className="pointer-events-none absolute inset-x-0 -top-8 mx-auto flex size-16 items-end justify-center transition-transform group-active/tile:scale-95 short:-top-6 short:size-13">
          {art}
        </span>
        <span className="text-22 leading-none">{title}</span>
        <span className="font-sans text-11 leading-snug font-medium text-ink-soft">{note}</span>
      </Button>
    </m.div>
  )
}
