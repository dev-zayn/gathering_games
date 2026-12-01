import { cn } from '@/lib/utils'

interface Props {
  title: string
  line?: string
  tone?: 'gold' | 'crimson'
}

/**
 * A big moment's ribbon across the screen: a lacquer band with gold pinstripes
 * between two gold chevron borders, the words in gold (a loss's in ruby). The
 * screen dims under it.
 */
export function Banner({ title, line, tone = 'gold' }: Props) {
  return (
    <div className="absolute inset-0 flex items-center">
      <div className="absolute inset-0 animate-[flash_1600ms_ease-out_both] bg-lapis-deep/60" />
      <div className="relative w-full animate-unroll">
        <div className="h-3 inlay-face" />
        <div className="lapis-face px-6 py-5 text-center shadow-court">
          <p
            className={cn(
              'animate-celebrate font-decree text-48 leading-tight [-webkit-text-stroke:0.08em_#0b0b0d] [paint-order:stroke_fill]',
              tone === 'gold' ? 'text-gold-lit' : 'text-crimson-lit',
            )}
          >
            {title}
          </p>
          {line && <p className="mt-1 animate-rise-in text-16 font-semibold text-ink-soft [animation-delay:200ms]">{line}</p>}
        </div>
        <div className="h-3 inlay-face" />
      </div>
    </div>
  )
}
