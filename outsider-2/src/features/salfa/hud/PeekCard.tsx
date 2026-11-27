import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import type { Card } from '@shared/protocol'
import { haptic } from '@/lib/miniapp'
import { cn } from '@/lib/utils'
import { NoteBack, QMark } from '../art'
import { blurbOf } from '../lib/category'
import { flip } from '@/lib/sound'

interface Props {
  card: Card
  category: string
  /** Called once the card has been held open long enough to read. */
  onSeen?: () => void
  className?: string
}

const READ_MS = 600

/**
 * This phone's card, face down. Held, it turns over: the word (and whom a
 * group's nickname means), or «إنت برا السالفة». Let go, it turns back, so a
 * neighbour's glance gets nothing.
 */
export function PeekCard({ card, category, onSeen, className }: Props) {
  const still = useReducedMotion()
  const [open, setOpen] = useState(false)
  const timer = useRef(0)
  const told = useRef(false)

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
    },
    [],
  )

  const show = () => {
    if (open) return
    setOpen(true)
    haptic('short')
    flip()
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      if (told.current) return
      told.current = true
      onSeen?.()
    }, READ_MS)
  }
  const hide = () => {
    window.clearTimeout(timer.current)
    setOpen(false)
  }

  return (
    <button
      type="button"
      data-own-feedback
      aria-label={open ? 'ورقتك مفتوحة' : 'اضغط مطوّل حتى تشوف ورقتك'}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        show()
      }}
      onPointerUp={hide}
      onPointerCancel={hide}
      onLostPointerCapture={hide}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') show()
      }}
      onKeyUp={hide}
      onBlur={hide}
      className={cn('relative aspect-5/7 touch-none select-none perspective-midrange', className)}
    >
      <m.span
        className="absolute inset-0 transform-3d"
        animate={{ rotateY: open ? 180 : 0, scale: open ? 1.04 : 1 }}
        transition={still ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 30 }}
      >
        <span className="absolute inset-0 backface-hidden">
          <NoteBack className="size-full" />
          <span className="absolute inset-x-2 bottom-3 rounded-full border-2 border-ink bg-paper px-2 py-1 text-center text-12 leading-tight font-bold text-ink shadow-sticker-sm">
            اضغط مطوّل وشوف بالسر
          </span>
        </span>
        <span className="absolute inset-0 flex rotate-y-180 flex-col items-center justify-center gap-1.5 rounded-card border-[2.5px] border-ink paper-grain p-3 text-center shadow-sticker backface-hidden">
          {card.outside ? (
            <>
              <QMark className="size-16" />
              <span className="font-display text-24 leading-tight text-pome">إنت برا السالفة!</span>
              <span className="text-12 text-ink-soft">{`الصنف: ${category}`}</span>
              <span className="text-11 leading-snug text-ink-faint">اسمع زين، مثّل إنك تعرف، ولگطها</span>
            </>
          ) : (
            <>
              <span className="text-11 text-ink-faint">{`${category} · ${blurbOf(category)}`}</span>
              <span dir="auto" className="font-display text-32 leading-tight break-words text-mint-deep">
                {card.word}
              </span>
              {card.meaning && (
                <span dir="auto" className="rounded-full bg-mint-soft px-2.5 py-0.5 text-13 font-semibold text-mint-deep">
                  {`= ${card.meaning}`}
                </span>
              )}
              <span className="text-11 leading-snug text-ink-faint">لمّح بيها، لا تفضحها</span>
            </>
          )}
        </span>
      </m.span>
    </button>
  )
}
