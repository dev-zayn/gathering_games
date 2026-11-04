import { useEffect, useState } from 'react'
import { m, useIsPresent } from 'framer-motion'
import { Crane, Dust, Hotel, House } from '@/features/monopoly/art/props'
import type { CameraRig } from './lib/camera-rig'
import { bbAt } from './lib/css'
import type { Point } from './lib/spots'
import { useFresh } from './use-fresh'

const GONE = { scaleY: 0.02, scaleX: 0.7, opacity: 0.4, transition: { duration: 0.38, ease: 'easeIn' as const } }
const STAY = { opacity: 0.99, transition: { duration: 0.7 } }

/** When the thing lands, and when the moment's helpers have gone, in ms from mounting. */
const TIMES = { house: { land: 360, over: 1100 }, hotel: { land: 900, over: 1700 } }

interface Props {
  kind: 'house' | 'hotel'
  at: Point
  color?: string
  lit: boolean
  camera: CameraRig
}

/** One building: billboard, entrance (drop or crane and rise), the dust when it lands and when it goes. */
export function BuildingBillboard({ kind, at, color, lit, camera }: Props) {
  const present = useIsPresent()
  const fresh = useFresh()
  const [act, setAct] = useState<'wait' | 'landed' | 'over'>(fresh ? 'wait' : 'over')
  useEffect(() => {
    if (!fresh) return
    const { land, over } = TIMES[kind]
    const a = window.setTimeout(() => {
      camera.nudge()
      setAct('landed')
    }, land)
    const b = window.setTimeout(() => {
      setAct('over')
    }, over)
    return () => {
      clearTimeout(a)
      clearTimeout(b)
    }
  }, [camera, kind, fresh])
  const hotel = kind === 'hotel'
  return (
    <div className="st-bb st-bb-at" style={bbAt(at.x, at.y)}>
      {hotel && act !== 'over' && <Crane className="st-crane st-in-crane" />}
      <m.div className="st-bld-exit" initial={false} exit={GONE}>
        <div className={fresh ? (hotel ? 'st-in-rise' : 'st-in-drop') : undefined}>
          {hotel ? <Hotel color={color} lit={lit} className="st-hotel" /> : <House color={color} lit={lit} className="st-house" />}
        </div>
      </m.div>
      {act === 'landed' && (
        <div className="st-puff live">
          <Dust />
        </div>
      )}
      {!present && (
        <m.div className="st-puff live" initial={false} exit={STAY}>
          <Dust />
        </m.div>
      )}
    </div>
  )
}
