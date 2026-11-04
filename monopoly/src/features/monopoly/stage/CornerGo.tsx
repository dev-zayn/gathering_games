import { Landmark } from '@/features/monopoly/art/landmarks'
import { Coin } from '@/features/monopoly/art/props'
import { GO_PAY } from '@shared/data/board'
import { WalkArrow } from './art/WalkArrow'

/** انطلق: gold, the arrow pointing left along the walk. */
export function CornerGo() {
  return (
    <div className="st-corner-face gold-face">
      <div className="st-corner-guilloche" />
      <Landmark id="go" className="st-go-art" />
      <p dir="rtl" className="st-go-name font-decree text-32">
        انطلق
      </p>
      <p dir="ltr" className="st-go-pay font-decree text-13">
        +{GO_PAY}
        <Coin className="st-price-coin" />
      </p>
      <WalkArrow className="st-go-arrow" />
    </div>
  )
}
