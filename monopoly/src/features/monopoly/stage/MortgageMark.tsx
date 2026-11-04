import { cn } from '@/lib/utils'
import { useFresh } from './use-fresh'

/** A mortgaged deed: the tile greys and a small red paper is slapped on it. */
export function MortgageMark() {
  const fresh = useFresh()
  return (
    <>
      <div className={cn('st-mortgage-grey', fresh && 'st-in-grey')} />
      <p dir="rtl" className={cn('st-mortgage-paper crimson-face font-deed font-bold text-13', fresh && 'st-in-slap')}>
        مرهون
      </p>
    </>
  )
}
