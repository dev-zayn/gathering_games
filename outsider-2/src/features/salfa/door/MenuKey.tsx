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

/** The door's one big key: a saffron sticker, the loud hand, and its picture breaking out of the top. */
export function MenuKey({ title, note, art, onClick }: Props) {
  return (
    <m.div variants={RISE} className="pt-7 short:pt-5">
      <Button
        size="xl"
        onClick={onClick}
        className="group/menu relative h-20 w-full justify-start rounded-sheet ps-5 pe-32 text-start shadow-sticker-lg short:h-17"
      >
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-28 leading-none font-extrabold short:text-24">{title}</span>
          <span className="truncate font-sans text-13 font-semibold text-ink-soft">{note}</span>
        </span>
        <span aria-hidden className="pointer-events-none absolute end-2 -top-8 flex h-24 w-30 items-end justify-center transition-transform group-active/menu:scale-95 short:-top-6 short:h-20">
          {art}
        </span>
      </Button>
    </m.div>
  )
}
