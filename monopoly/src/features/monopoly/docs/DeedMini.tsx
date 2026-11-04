import { Landmark } from '@/features/monopoly/art/landmarks'
import type { Deed } from '@shared/data/board'
import { cn } from '@/lib/utils'
import { deedSkin } from './deed-skin'

interface Props {
  deed: Deed
  mortgaged?: boolean
  ownerColor?: string
  live?: boolean
  className?: string
}

/** A deed at 96 px wide, for the hand and the trade sheet: its band, its landmark, its name, its price. */
export function DeedMini({ deed, mortgaged, ownerColor, live, className }: Props) {
  const skin = deedSkin(deed)
  return (
    <article dir="rtl" className={cn('doc-sheet aspect-[5/7]', live && 'live', className)}>
      <div className="dm-face paper-face shadow-court">
        <div className="dm-band" style={{ backgroundColor: skin.color }}>
          {ownerColor && <span className="dm-owner border-paper-ink" style={{ backgroundColor: ownerColor }} />}
        </div>
        <Landmark id={deed.art} className="dm-art" />
        <h4 className="dm-name font-deed font-bold text-paper-ink">{deed.name}</h4>
        <p className="dm-price font-decree text-gold-deep">
          <bdi>{deed.price}</bdi>
        </p>
        {mortgaged && <span className="dm-mortgaged font-deed font-bold text-crimson border-crimson">مرهون</span>}
      </div>
    </article>
  )
}
