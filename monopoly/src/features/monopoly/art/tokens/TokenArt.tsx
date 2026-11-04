import type { ComponentType, CSSProperties } from 'react'
import type { TokenId } from '@shared/data/tokens'
import { Boat } from './Boat'
import { Camel } from './Camel'
import { Dallah } from './Dallah'
import { Fish } from './Fish'
import { Istikan } from './Istikan'
import { Palm } from './Palm'
import { Pigeon } from './Pigeon'
import { Tuktuk } from './Tuktuk'

const ART: Readonly<Record<TokenId, ComponentType<{ className?: string; style?: CSSProperties }>>> = {
  tuktuk: Tuktuk,
  istikan: Istikan,
  dallah: Dallah,
  fish: Fish,
  boat: Boat,
  camel: Camel,
  palm: Palm,
  pigeon: Pigeon,
}

/** A player's token as a die-cut sticker, feet at y=92, centred at x=50. */
export function TokenArt({ id, className, style }: { id: TokenId; className?: string; style?: CSSProperties }) {
  const Art = ART[id]
  return <Art className={className} style={style} />
}
