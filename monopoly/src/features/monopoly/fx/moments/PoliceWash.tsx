import { PoliceLight } from '@/features/monopoly/art/props'
import { place } from '../lib/css'
import { screenSize } from '../lib/places'
import { Act } from './Act'

interface Props {
  ms: number
}

function pulses(beats: number, shift: number, peak: number): Keyframe[] {
  const kf: Keyframe[] = [{ offset: 0, opacity: 0 }]
  for (let i = 0; i < beats; i++) {
    kf.push({ offset: Math.min(0.97, (i + shift) / beats), opacity: i % 2 ? peak * 0.65 : peak })
    kf.push({ offset: Math.min(0.98, (i + shift + 0.45) / beats), opacity: 0.04 })
  }
  kf.push({ offset: 1, opacity: 0 })
  return kf
}

/** The police are here: a red wash and a blue wash taking turns over the whole screen, and the light on top. */
export function PoliceWash({ ms }: Props) {
  const { w } = screenSize()
  const beats = Math.max(4, Math.round(ms / 300))
  return (
    <>
      <Act kf={pulses(beats, 0.1, 0.72)} ms={ms} rest={1} className="absolute inset-0 bg-linear-to-r from-crimson-lit via-crimson/50 to-transparent to-80%" />
      <Act kf={pulses(beats, 0.6, 0.72)} ms={ms} rest={1} className="absolute inset-0 bg-linear-to-l from-azure via-g-capital/60 to-transparent to-80%" />
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: place(w / 2, 40, 0, 0.6) },
          { offset: 0.08, opacity: 1, transform: place(w / 2, 92, 0, 1.08) },
          { offset: 0.14, opacity: 1, transform: place(w / 2, 86, 0, 1) },
          { offset: 0.9, opacity: 1, transform: place(w / 2, 86, 0, 1) },
          { offset: 1, opacity: 0, transform: place(w / 2, 40, 0, 0.8) },
        ]}
        ms={ms}
        rest={3}
        className="absolute start-0 top-0"
      >
        <PoliceLight className="live size-24" />
      </Act>
    </>
  )
}
