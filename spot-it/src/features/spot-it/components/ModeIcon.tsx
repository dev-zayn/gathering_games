import { Flame, Gift, Grid3x3, Layers, Waves } from 'lucide-react'
import type { SpotMode } from '@shared/protocol'

const ICONS = { tower: Layers, well: Waves, potato: Flame, gift: Gift, triplet: Grid3x3 } as const

/** A mini-game's mark on its board. */
export function ModeIcon({ mode, className }: { mode: SpotMode; className?: string }) {
  const Icon = ICONS[mode]
  return <Icon aria-hidden className={className} />
}
