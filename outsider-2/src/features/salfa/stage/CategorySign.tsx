import { blurbOf } from '../lib/category'

interface Props {
  category: string
  hand: number
  hands: number
}

/** The hand's category on a paper sign leaning on the tray: everyone's to know, the one outside the talk too. */
export function CategorySign({ category, hand, hands }: Props) {
  return (
    <div className="-mt-3 flex max-w-full animate-slap flex-col items-center rounded-control border-[2.5px] border-ink bg-paper px-3 py-1 text-center shadow-sticker" style={{ rotate: '-3deg' }}>
      <span dir="ltr" className="font-display text-10 leading-none text-ink-faint">{`${String(hand)} / ${String(hands)}`}</span>
      <span className="truncate font-display text-18 leading-tight text-carpet">{category}</span>
      <span className="truncate text-10 leading-tight text-ink-soft">{blurbOf(category)}</span>
    </div>
  )
}
