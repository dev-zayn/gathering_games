import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  icon: LucideIcon
  label: string
  /** A small count on the key. */
  badge?: number
  /** There is something to do behind it. */
  dot?: boolean
  onClick: () => void
}

/** One of the dock's small keys: a glazed brick with an icon over a word. */
export function ChromeKey({ icon: Icon, label, badge, dot, onClick }: Props) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="relative h-12 min-w-0 flex-1 flex-col gap-0 rounded-control bg-velvet-raised px-0 text-11 leading-tight text-ink shadow-key active:translate-y-0.5 active:shadow-key-pressed"
    >
      <Icon aria-hidden className="size-4.5 text-gold-lit" />
      {label}
      {badge !== undefined && badge > 0 && (
        <span className="absolute start-1 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-paper-lit px-1 font-decree text-10 leading-none text-paper-ink">
          {badge}
        </span>
      )}
      {dot && <span aria-label="تگدر تبني" className="absolute end-1.5 top-1.5 size-2.5 animate-breathe rounded-full border border-gold-deep bg-gold-lit" />}
    </Button>
  )
}
