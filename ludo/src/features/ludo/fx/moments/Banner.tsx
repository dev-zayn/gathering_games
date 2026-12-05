import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  title: string
  line?: string
  tone?: 'brass' | 'red' | 'green'
  art?: ReactNode
}

/**
 * A big moment's plate across the screen: dark wood between two bands of the board's four
 * colours, the words in brass (a loss in red, good news in green). The screen dims under it.
 */
export function Banner({ title, line, tone = 'brass', art }: Props) {
  return (
    <div className="absolute inset-0 flex items-center">
      <div className="absolute inset-0 animate-[flash_1700ms_ease-out_both] bg-velvet-deep/70" />
      <div className="relative w-full animate-unroll">
        <div className="h-2 inlay-face" />
        <div className="flex flex-col items-center lapis-face px-6 py-4 text-center shadow-court">
          {art}
          <p
            className={cn(
              'animate-celebrate font-decree text-40 leading-tight',
              tone === 'brass' ? 'text-gold-lit' : tone === 'green' ? 'text-turquoise-lit' : 'text-crimson-lit',
            )}
          >
            {title}
          </p>
          {line && <p className="mt-1 animate-rise-in text-15 font-semibold text-ink-soft [animation-delay:200ms]">{line}</p>}
        </div>
        <div className="h-2 inlay-face" />
      </div>
    </div>
  )
}
