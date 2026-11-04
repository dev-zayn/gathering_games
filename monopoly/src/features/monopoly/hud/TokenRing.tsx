import type { TokenId } from '@shared/data/tokens'
import { TOKENS } from '@shared/data/tokens'
import { TokenArt } from '@/features/monopoly/art/tokens'
import { cn } from '@/lib/utils'

interface Props {
  token: TokenId | null
  /** Sets the box, e.g. `size-11`. */
  className?: string
  /** The art's own loops run. */
  live?: boolean
  dim?: boolean
}

/** A player's face everywhere: their token on cream, in a ring of their colour. */
export function TokenRing({ token, className, live, dim }: Props) {
  const color = token ? TOKENS[token].color : undefined
  return (
    <span
      className={cn('relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border-3 border-hairline-strong bg-paper-lit shadow-court', live && 'live', dim && 'opacity-45 grayscale', className)}
      style={color ? { borderColor: color } : undefined}
    >
      {token ? <TokenArt id={token} className="size-full scale-110" /> : <span className="font-decree text-16 text-paper-soft">؟</span>}
    </span>
  )
}
