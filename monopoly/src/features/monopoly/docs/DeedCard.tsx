import { Landmark } from '@/features/monopoly/art/landmarks'
import { deedAt, mortgageOf, unmortgageOf } from '@shared/data/board'
import { cn } from '@/lib/utils'
import { deedSerial, deedSkin } from './deed-skin'
import { DeedMini } from './DeedMini'
import { DeedRentTable } from './DeedRentTable'
import { Guilloche } from './Guilloche'
import { RegistrarSeal } from './RegistrarSeal'

interface Props {
  /** The space on the board. */
  tile: number
  /** Whose name is on it: a display name, or a name and their token's colour. */
  owner?: string | { name: string; color?: string } | null
  /** Buildings on a street (5 a hotel), or stations or utilities held: the line to mark. */
  level?: number
  /** A street whose whole colour set is held: at level 0, marks «مع الطقم». */
  fullSet?: boolean
  mortgaged?: boolean
  live?: boolean
  /** The 96 px mini: band, landmark, name, price. */
  compact?: boolean
  /** Sets the deed's width: it is 5:7 and everything on it scales with that width. */
  className?: string
}

/** The title deed: a «سند طابو» from the neighbourhood's registry. */
export function DeedCard({ tile, owner, level, fullSet, mortgaged, live, compact, className }: Props) {
  const deed = deedAt(tile)
  if (!deed) return null
  const name = typeof owner === 'string' ? owner : owner?.name
  const ownerColor = typeof owner === 'object' ? owner?.color : undefined
  if (compact) return <DeedMini deed={deed} mortgaged={mortgaged} ownerColor={ownerColor} live={live} className={className} />
  const skin = deedSkin(deed)
  return (
    <article dir="rtl" className={cn('doc-sheet aspect-[5/7]', live && 'live', className)}>
      <div className="dc-face paper-face shadow-court">
        <Guilloche className="dc-guilloche" />
        <div className="dc-frame border-paper-soft/60" />
        <p className="dc-office font-deed text-paper-soft">دائرة طابو المحلة · سند ملكية</p>
        <header className="dc-band" style={{ backgroundColor: skin.color, color: skin.ink }}>
          <span className="dc-group font-sans">{skin.group}</span>
          <h3 className="dc-name font-deed font-bold">{deed.name}</h3>
        </header>
        <div className="dc-picture">
          <div className="dc-side">
            <span className="dc-side-label font-sans text-paper-soft">السعر</span>
            <bdi className="dc-side-value font-decree text-paper-ink">{deed.price}</bdi>
          </div>
          <Landmark id={deed.art} className="dc-art" />
          <div className="dc-side">
            <span className="dc-side-label font-sans text-paper-soft">{deed.kind === 'street' ? 'البيت' : 'الرهن'}</span>
            <bdi className="dc-side-value font-decree text-paper-ink">{deed.kind === 'street' ? deed.build : mortgageOf(deed)}</bdi>
          </div>
        </div>
        <DeedRentTable deed={deed} level={level} fullSet={fullSet} />
        <div className="dc-values">
          <span className="dc-value font-sans text-paper-soft">
            الرهن <bdi className="font-decree text-paper-ink">{mortgageOf(deed)}</bdi>
          </span>
          <span className="dc-value font-sans text-paper-soft">
            فك الرهن <bdi className="font-decree text-paper-ink">{unmortgageOf(deed)}</bdi>
          </span>
        </div>
        <footer className="dc-foot">
          <div className="dc-foot-lines">
            <p className="dc-holder font-deed text-paper-ink">
              {ownerColor && <span className="dc-owner border-paper-ink" style={{ backgroundColor: ownerColor }} />}
              باسم: {name ?? '................'}
            </p>
            <p className="dc-serial font-sans text-paper-soft">
              قيد <bdi dir="ltr">{deedSerial(tile)}</bdi>
            </p>
          </div>
          <RegistrarSeal className="dc-seal" />
        </footer>
        {mortgaged && <span className="dc-mortgaged font-deed font-bold text-crimson border-crimson">مرهون</span>}
      </div>
    </article>
  )
}
