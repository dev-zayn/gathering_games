import { cn } from '@/lib/utils'
import { Mask, QMark } from '../../art'
import { Face } from '../../art/faces/Face'

interface Props {
  look: number
  name: string
  /** The table picked them. */
  caught: boolean
  /** Whom the table picked instead, if anyone. */
  wrong: string | null
}

/** The one outside the talk, shown to all: the face big, the mask slapped on, the verdict. */
export function Unmask({ look, name, caught, wrong }: Props) {
  const title = caught ? 'انكشف!' : wrong ? 'غلطتوا!' : 'فلت!'
  const line = caught ? `${name} هو اللي برا السالفة` : wrong ? `مو ${wrong}… ${name} هو اللي برا السالفة` : `${name} كان برا السالفة، وما اتفقتوا عليه`
  return (
    <div className={cn('absolute inset-0 flex flex-col items-center justify-center gap-4 px-6', caught ? 'bg-mint/80' : 'bg-pome/80')}>
      <div className="relative size-48 animate-celebrate">
        <span className="absolute inset-0 overflow-hidden rounded-full border-[3px] border-ink bg-paper shadow-sticker-lg">
          <Face look={look} mood={caught ? 'sweat' : 'smug'} className="live size-full" />
        </span>
        <Mask className="absolute start-[22%] top-[31%] w-[56%] animate-slap" style={{ animationDelay: '500ms' }} />
        <QMark className="absolute -end-4 -top-4 size-20 animate-slap" style={{ animationDelay: '700ms' }} />
      </div>
      <div className="flex animate-slap flex-col items-center gap-1 rounded-card border-[3px] border-ink bg-paper px-5 py-3 text-center shadow-sticker-lg" style={{ rotate: '-3deg', animationDelay: '300ms' }}>
        <span className={cn('font-display text-40 leading-none', caught ? 'text-mint-deep' : 'text-pome')}>{title}</span>
        <span className="text-16 font-semibold text-ink">{line}</span>
      </div>
    </div>
  )
}
