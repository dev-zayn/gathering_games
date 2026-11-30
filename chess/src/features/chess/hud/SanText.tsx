import type { Side } from '@shared/chess/types'
import { PieceArt } from '../art/pieces'

const LETTERS = { K: 'k', Q: 'q', R: 'r', B: 'b', N: 'n' } as const
type Letter = keyof typeof LETTERS

const isLetter = (c: string | undefined): c is Letter => c !== undefined && c in LETTERS

/** A move in figurines: the piece drawn, then the square («♘f3»), a promotion's piece after its «=», always left to right. */
export function SanText({ san, side, className }: { san: string; side: Side; className?: string }) {
  const head = san[0]
  const piece = isLetter(head) ? LETTERS[head] : null
  const body = piece ? san.slice(1) : san
  const at = body.indexOf('=')
  const promo = at >= 0 ? body[at + 1] : undefined
  const before = at >= 0 ? body.slice(0, at + 1) : body
  const after = at >= 0 ? body.slice(at + 2) : ''
  return (
    <bdi dir="ltr" className={className}>
      <span className="inline-flex items-center">
        {piece && <PieceArt type={piece} color={side} className="-me-0.5 inline-block size-[1.25em]" />}
        <span>{before}</span>
        {isLetter(promo) && <PieceArt type={LETTERS[promo]} color={side} className="inline-block size-[1.25em]" />}
        {after && <span>{after}</span>}
      </span>
    </bdi>
  )
}
