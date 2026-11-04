import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Props {
  art: ReactNode
  title: string
  note?: string
  disabled?: boolean
  tone: 'gold' | 'paper' | 'jade'
  index: number
  onClick: () => void
}

const TONES: Readonly<Record<Props['tone'], string>> = {
  gold: 'gold-face text-gold-ink',
  paper: 'paper-face text-paper-ink',
  jade: 'jade-face text-white',
}

/** One of the ways out of jail: a tall chunky key with its picture. */
export function JailKey({ art, title, note, disabled, tone, index, onClick }: Props) {
  const still = useReducedMotion()
  return (
    <m.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      initial={still ? false : { y: 28, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20, delay: index * 0.05 }}
      className={cn(
        'flex min-h-24 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-button border-2 border-paper-ink/60 px-1 py-1.5 shadow-key transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-0.5 active:shadow-key-pressed disabled:bg-none disabled:bg-velvet-raised disabled:text-ink-faint disabled:shadow-none',
        TONES[tone],
      )}
    >
      {art}
      <span className="text-center font-decree text-15 leading-tight">{title}</span>
      {note && <span className="text-center text-10 leading-tight font-semibold opacity-80">{note}</span>}
    </m.button>
  )
}
