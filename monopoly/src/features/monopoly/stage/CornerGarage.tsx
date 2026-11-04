import { Landmark } from '@/features/monopoly/art/landmarks'

/** الگراج: the free space, a lot's painted bays. */
export function CornerGarage() {
  return (
    <div className="st-corner-face st-garage">
      <div className="st-garage-bays" />
      <Landmark id="garage" className="st-corner-art" />
      <p dir="rtl" className="st-corner-name font-decree text-20">
        الگراج
      </p>
    </div>
  )
}
