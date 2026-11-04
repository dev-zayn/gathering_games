import { STATION_RENT, UTILITY_TIMES, type Deed } from '@shared/data/board'
import { cn } from '@/lib/utils'

interface Row {
  label: string
  value: string
  on: boolean
}

/** A deed's lines. `level`: buildings on a street (5 a hotel), stations held, utilities held. */
function rowsOf(deed: Deed, level: number | undefined, fullSet: boolean | undefined): Row[] {
  if (deed.kind === 'street') {
    const [bare, one, two, three, four, hotel] = deed.rent
    const at = level ?? -1
    return [
      { label: 'الأجرة', value: String(bare), on: at === 0 && !fullSet },
      { label: 'مع الطقم', value: String(bare * 2), on: at === 0 && Boolean(fullSet) },
      { label: 'بيت واحد', value: String(one), on: at === 1 },
      { label: 'بيتين', value: String(two), on: at === 2 },
      { label: '3 بيوت', value: String(three), on: at === 3 },
      { label: '4 بيوت', value: String(four), on: at === 4 },
      { label: 'فندق', value: String(hotel), on: at === 5 },
    ]
  }
  if (deed.kind === 'station') {
    return [1, 2, 3, 4].map((n) => ({
      label: n === 1 ? 'محطة وحدة' : n === 2 ? 'محطتين' : `${String(n)} محطات`,
      value: String(STATION_RENT[n] ?? 0),
      on: level === n,
    }))
  }
  return [1, 2].map((n) => ({
    label: n === 1 ? 'دائرة وحدة' : 'الدائرتين',
    value: `${String(UTILITY_TIMES[n] ?? 0)} × الزار`,
    on: level === n,
  }))
}

/** The rent lines, the current one marked in gold. */
export function DeedRentTable({ deed, level, fullSet }: { deed: Deed; level?: number; fullSet?: boolean }) {
  return (
    <ul className="dc-rows">
      {rowsOf(deed, level, fullSet).map((row) => (
        <li key={row.label} className={cn('dc-row', row.on && 'dc-row-on gold-face text-gold-ink')}>
          <span className="dc-row-label font-sans">{row.label}</span>
          <span className="dc-leader border-paper-soft/40" />
          <bdi dir="rtl" className="dc-row-value font-decree">{row.value}</bdi>
        </li>
      ))}
    </ul>
  )
}
