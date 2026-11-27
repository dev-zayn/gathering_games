import { cn } from '@/lib/utils'

const TONES = {
  saffron: 'bg-saffron text-ink',
  pome: 'bg-pome text-paper',
  mint: 'bg-mint text-paper',
  paper: 'bg-paper text-ink',
  indigo: 'bg-indigo text-paper',
} as const

interface Props {
  text: string
  sub?: string
  tone?: keyof typeof TONES
  /** Where on the screen, from the top: the room's middle by default. */
  top?: string
}

/** A word slapped on the room like a sticker, tilted, then gone. */
export function BigWord({ text, sub, tone = 'saffron', top = '38%' }: Props) {
  return (
    <div className="absolute inset-x-0 flex justify-center px-6" style={{ top }}>
      <div className={cn('flex max-w-full animate-slap flex-col items-center rounded-card border-[3px] border-ink px-5 py-2.5 text-center shadow-sticker-lg', TONES[tone])} style={{ rotate: '-4deg' }}>
        <span className="font-display text-32 leading-tight">{text}</span>
        {sub && <span className="text-15 font-semibold opacity-85">{sub}</span>}
      </div>
    </div>
  )
}
