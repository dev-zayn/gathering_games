import type { CSSProperties } from 'react'
import { Check, WifiOff } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Ballot, Cushion, Finger, Mask, QMark } from '../art'
import { Face } from '../art/faces/Face'
import { FACE_LOOKS } from '../art/faces/looks'
import type { Mood } from '../art/faces/moods'

export interface SeatProps {
  id: string
  name: string
  look: number
  size: number
  x: number
  y: number
  you: boolean
  mood: Mood
  connected: boolean
  score: number
  /** What the seat shows above the face's corner. */
  mark: 'card' | 'seen' | 'voted' | null
  /** Fingers pointed at it in the last vote closed. */
  pointed: number
  role: 'asker' | 'target' | null
  accused: boolean
  outsider: boolean
  /** In the vote: this phone may pick it, and did. */
  onPick?: () => void
  picked: boolean
}

/** One cushion round the rug: the face, the name, the score, and what the table says about them now. */
export function Seat(p: SeatProps) {
  const look = FACE_LOOKS[p.look % FACE_LOOKS.length] ?? FACE_LOOKS[0]
  const face = Math.round(p.size * 0.74)
  const style: CSSProperties = { left: p.x, top: p.y, width: p.size, height: p.size }
  const body = (
    <>
      <Cushion color={look?.seat ?? '#f6b23a'} shade={look?.seatShade ?? '#c47f12'} className="absolute inset-0 size-full" />
      {p.role && (
        <span
          aria-hidden
          className={cn('absolute inset-1 animate-ripple rounded-full border-4', p.role === 'asker' ? 'border-saffron-lit' : 'border-sky')}
        />
      )}
      <span
        className={cn(
          'absolute top-1/2 left-1/2 -translate-1/2 overflow-hidden rounded-full border-[2.5px] border-ink bg-paper transition-[filter,opacity] duration-500',
          p.accused && 'border-4 border-pome',
          p.picked && 'border-4 border-mint',
          !p.connected && 'opacity-55 grayscale',
        )}
        style={{ width: face, height: face }}
      >
        <Face look={p.look} mood={p.mood} className={cn('size-full', p.mood === 'talk' && 'live')} />
        {p.outsider && <Mask className="absolute start-[22%] top-[31%] w-[56%] animate-slap" />}
      </span>
      {p.outsider && <QMark className="absolute -end-1 -top-2 size-[42%] animate-slap" />}
      {p.picked && <Finger className="absolute start-1/2 -top-[46%] size-[52%] -translate-x-1/2 rotate-180 animate-pop" />}
      {!p.outsider && p.mark && (
        <span className="absolute -start-1 -top-1 grid size-[34%] min-h-5 min-w-5 place-items-center">
          {p.mark === 'seen' ? (
            <span className="grid size-full place-items-center rounded-full border-2 border-ink bg-mint text-paper shadow-sticker-sm">
              <Check className="size-[70%]" strokeWidth={3} />
            </span>
          ) : p.mark === 'voted' ? (
            <Ballot className="size-full animate-pop" />
          ) : (
            <span className="h-full w-[74%] rounded-[3px] border-2 border-ink bg-carpet shadow-sticker-sm" />
          )}
        </span>
      )}
      {p.pointed > 0 && (
        <span
          dir="ltr"
          className="absolute -end-2 top-[40%] flex animate-slap items-center gap-0.5 rounded-full border-2 border-ink bg-pome px-1.5 font-display text-14 leading-none text-paper shadow-sticker-sm"
        >
          {`☝${String(p.pointed)}`}
        </span>
      )}
      {!p.connected && <WifiOff aria-label="مو متصل" className="absolute -start-1 bottom-[18%] size-4 rounded-full bg-paper p-0.5 text-ink" />}
      <span className="absolute -bottom-2.5 left-1/2 flex max-w-[150%] -translate-x-1/2 items-center gap-1 rounded-full border-2 border-ink bg-paper px-2 py-px shadow-sticker-sm">
        <span dir="auto" className={cn('truncate text-11 leading-tight font-bold', p.you ? 'text-indigo' : 'text-ink')}>
          {p.you ? 'إنت' : p.name}
        </span>
        <span data-fx={`score:${p.id}`} className="font-display text-12 leading-tight text-saffron-deep">
          {p.score}
        </span>
      </span>
    </>
  )
  const box = 'absolute -translate-1/2'
  if (p.onPick) {
    return (
      <button type="button" data-fx={`seat:${p.id}`} aria-label={`صوّت على ${p.name}`} aria-pressed={p.picked} onClick={p.onPick} className={cn(box, 'touch-manipulation active:scale-95')} style={style}>
        {body}
      </button>
    )
  }
  return (
    <div data-fx={`seat:${p.id}`} aria-label={p.you ? 'إنت' : p.name} className={box} style={style}>
      {body}
    </div>
  )
}
