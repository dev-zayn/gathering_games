import { Landmark } from '@/features/monopoly/art/landmarks'

/** روح للتوقيف: the stamp's red. */
export function CornerGoToJail() {
  return (
    <div className="st-corner-face crimson-face st-gotojail">
      <div className="st-corner-guilloche" />
      <Landmark id="goToJail" className="st-corner-art" />
      <p dir="rtl" className="st-corner-name st-corner-name-light font-decree text-18">
        روح للتوقيف
      </p>
    </div>
  )
}
