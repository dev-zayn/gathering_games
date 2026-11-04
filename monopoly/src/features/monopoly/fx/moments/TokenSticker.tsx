import { TokenArt } from '@/features/monopoly/art/tokens'
import type { TokenId } from '@shared/data/tokens'

interface Props {
  token: TokenId | null
  className?: string
}

/** A player's token, or (a seat that never picked) nothing. */
export function TokenSticker({ token, className }: Props) {
  return token ? <TokenArt id={token} className={className} /> : null
}
