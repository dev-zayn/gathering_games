import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface Props {
  /** The edition under the masthead: «العدد 2 · الصبح». */
  edition: string
  headline: string
  /** The headline's tone: a killing in red, good news in ink. */
  tone?: 'blood' | 'ink'
  /** The front page's photograph. */
  photo: ReactNode
  /** The story under the photo. */
  children: ReactNode
  className?: string
}

/** The widths of the story's lines of set type, under its first words. */
const LINES = ['w-full', 'w-11/12', 'w-5/6', 'w-3/4', 'w-4/5', 'w-2/3'] as const

/**
 * The city's morning paper, spinning in as in the films: the masthead between
 * double rules, the headline, the photograph, and the story in a column of set
 * type beside it.
 */
export function Newspaper({ edition, headline, tone = 'ink', photo, children, className }: Props) {
  return (
    <article className={cn('mx-auto w-full max-w-sm -rotate-1 animate-spin-in rounded-paper newsprint p-3 text-ink shadow-paper', className)}>
      <header className="flex items-end justify-between gap-2 border-b-4 border-double border-ink pb-1">
        <span className="font-display text-28 leading-none">جريدة المدينة</span>
        <span className="pb-0.5 text-11 font-semibold text-ink-soft">{edition}</span>
      </header>
      <h2 className={cn('py-2 text-center font-display text-40 leading-tight short:text-32', tone === 'blood' ? 'text-blood-deep' : 'text-ink')}>{headline}</h2>
      <div className="grid grid-cols-5 gap-2.5 border-t-2 border-ink pt-2.5">
        <div className="col-span-3 overflow-hidden rounded-paper border-2 border-ink">{photo}</div>
        <div className="col-span-2 flex flex-col gap-1.5">
          <div className="text-13 leading-snug font-semibold">{children}</div>
          {LINES.map((w) => (
            <span key={w} aria-hidden className={cn('h-1.5 rounded-full bg-ink/15', w)} />
          ))}
        </div>
      </div>
    </article>
  )
}
