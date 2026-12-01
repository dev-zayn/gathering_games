import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  title: string
  line?: string
  tone?: 'yellow' | 'red' | 'green'
  art?: ReactNode
}

/**
 * A big moment's plate across the screen: steel between two hazard bands, the words
 * in stencil yellow (a loss in red). The screen dims under it.
 */
export function Banner({ title, line, tone = 'yellow', art }: Props) {
  return (
    <div className="absolute inset-0 flex items-center">
      <div className="absolute inset-0 animate-[flash_1700ms_ease-out_both] bg-palace/70" />
      <div className="relative w-full animate-unroll">
        <div className="h-2.5 inlay-face" />
        <div className="flex flex-col items-center lapis-face px-6 py-4 text-center shadow-court">
          {art}
          <p
            className={cn(
              'animate-celebrate font-decree text-40 leading-tight',
              tone === 'yellow' ? 'text-gold' : tone === 'green' ? 'text-turquoise-lit' : 'text-crimson-lit',
            )}
          >
            {title}
          </p>
          {line && <p className="mt-1 animate-rise-in text-15 font-semibold text-ink-soft [animation-delay:200ms]">{line}</p>}
        </div>
        <div className="h-2.5 inlay-face" />
      </div>
    </div>
  )
}
