import { Landmark } from '@/features/monopoly/art/landmarks'

/** التوقيف: the cell in the corner facing the middle, the visitors' strip round it. */
export function CornerJail() {
  return (
    <div className="st-corner-face st-jail">
      <div className="st-jail-cell">
        <Landmark id="jail" className="st-jail-art" />
        <p dir="rtl" className="st-jail-name font-decree text-16">
          التوقيف
        </p>
      </div>
      <p dir="rtl" className="st-jail-visit font-deed font-bold text-11">
        بس زيارة
      </p>
      <p dir="rtl" className="st-jail-visit-side font-deed font-bold text-11">
        بس زيارة
      </p>
    </div>
  )
}
