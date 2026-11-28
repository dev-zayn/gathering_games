import type { ReactNode } from 'react'
import { m } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { RISE } from './door-motion'

interface Props {
  title: string
  note: string
  /** The picture standing on the key's far end, its head over the top edge. */
  art: ReactNode
  onClick: () => void
}

/** The door's one big key: gold with the painter's brown outline, a sticker's lettering, and its picture breaking out of the top. */
export function MenuKey({ title, note, art, onClick }: Props) {
  return (
    <m.div variants={RISE} className="pt-6 short:pt-5">
      <Button
        onClick={onClick}
        className="group/menu relative h-20 w-full short:h-17 justify-start rounded-sheet border-3 border-paper-ink ps-5 pe-30 text-start"
      >
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="font-decree text-28 leading-none short:text-24 font-normal text-paper-lit text-outline">{title}</span>
          <span className="truncate text-13 font-semibold text-gold-ink/80">{note}</span>
        </span>
        <span aria-hidden className="pointer-events-none absolute end-2 -top-7 flex h-24 w-28 items-end justify-center transition-transform group-active/menu:scale-95">
          {art}
        </span>
      </Button>
    </m.div>
  )
}
