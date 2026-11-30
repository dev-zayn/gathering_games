import type { CSSProperties, ReactElement } from 'react'
import { cn } from '@/lib/utils'
import { Bishop } from './Bishop'
import { King } from './King'
import { Knight } from './Knight'
import { Pawn } from './Pawn'
import { Queen } from './Queen'
import { Rook } from './Rook'
import { TONES, type Tone } from './tones'
import type { PieceType, Side } from '@shared/chess/types'

function draw(type: PieceType, tone: Tone): ReactElement {
  switch (type) {
    case 'k':
      return <King tone={tone} />
    case 'q':
      return <Queen tone={tone} />
    case 'r':
      return <Rook tone={tone} />
    case 'b':
      return <Bishop tone={tone} />
    case 'n':
      return <Knight tone={tone} />
    case 'p':
      return <Pawn tone={tone} />
  }
}

/** One chess piece in its set's colours: a 100-unit square, the base at the bottom. */
export function PieceArt({
  type,
  color,
  className,
  style,
}: {
  type: PieceType
  color: Side
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('piece', className)} style={style}>
      {draw(type, TONES[color])}
    </svg>
  )
}
