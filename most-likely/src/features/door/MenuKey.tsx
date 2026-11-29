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

/** The door's one big key: the streetgold's amber, outlined in ink, its picture breaking out of the top. */
export function MenuKey({ title, note, art, onClick }: Props) {
  return (
    <m.div variants={RISE} className="pt-8 short:pt-6">
      <Button size="xl" onClick={onClick} className="group/menu relative h-20 w-full justify-start rounded-card ps-5 pe-32 text-start short:h-17">
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-32 leading-none short:text-28">{title}</span>
          <span className="truncate font-sans text-12 font-semibold text-ink-soft">{note}</span>
        </span>
        <span aria-hidden className="pointer-events-none absolute end-3 -top-10 flex h-24 w-28 items-end justify-center transition-transform group-active/menu:scale-95 short:-top-8 short:h-20">
          {art}
        </span>
      </Button>
    </m.div>
  )
}
