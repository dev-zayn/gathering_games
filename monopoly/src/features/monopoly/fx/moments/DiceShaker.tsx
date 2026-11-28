import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { randomFace } from '../lib/chance'
import { fxBox, screenSize } from '../lib/places'
import { diceFist, useFist } from '../dice-store'
import { Act } from './Act'
import { DieCube } from './DieCube'

const SIZE = 44

const RATTLE_A: Keyframe[] = [
  { transform: 'translate(-2px, 0) rotateX(-30deg) rotateY(40deg) rotateZ(0deg)' },
  { transform: 'translate(7px, -11px) rotateX(70deg) rotateY(-30deg) rotateZ(60deg)' },
  { transform: 'translate(-6px, -3px) rotateX(160deg) rotateY(50deg) rotateZ(110deg)' },
  { transform: 'translate(4px, -9px) rotateX(250deg) rotateY(120deg) rotateZ(180deg)' },
  { transform: 'translate(-2px, 0) rotateX(330deg) rotateY(400deg) rotateZ(360deg)' },
]
const RATTLE_B: Keyframe[] = [
  { transform: 'translate(3px, -4px) rotateX(40deg) rotateY(-20deg) rotateZ(30deg)' },
  { transform: 'translate(-8px, -14px) rotateX(-60deg) rotateY(70deg) rotateZ(-40deg)' },
  { transform: 'translate(6px, -2px) rotateX(-170deg) rotateY(160deg) rotateZ(-120deg)' },
  { transform: 'translate(-5px, -10px) rotateX(-260deg) rotateY(230deg) rotateZ(-200deg)' },
  { transform: 'translate(3px, -4px) rotateX(-320deg) rotateY(380deg) rotateZ(-330deg)' },
]

/**
 * Above the roll key while it is held: two dice shaking in an unseen fist, their faces turning
 * over at random (never a fixed pair that reads like a result). Let go, they hang, then drop if no roll comes.
 */
export function DiceShaker() {
  const fist = useFist()
  const root = useRef<HTMLDivElement>(null)
  const [faces, setFaces] = useState<readonly [number, number]>(() => [randomFace(), randomFace()])
  useEffect(() => {
    if (fist !== 'shaking') return
    const t = window.setInterval(() => {
      setFaces([randomFace(), randomFace()])
    }, 150)
    return () => {
      window.clearInterval(t)
    }
  }, [fist])
  const key = fxBox('roll')
  const { w, h } = screenSize()
  const x = key?.x ?? w / 2
  const y = (key ? key.y - key.h / 2 : h - 120) - 42
  useLayoutEffect(() => {
    diceFist.setHeldAt({ x, y })
    if (fist === 'dropped') {
      root.current?.animate(
        [
          { transform: 'translateY(0)', opacity: 1 },
          { transform: 'translateY(120px)', opacity: 0 },
        ],
        { duration: 400, easing: 'cubic-bezier(0.55, 0.055, 0.675, 0.19)', fill: 'both' },
      )
    }
  }, [fist, x, y])
  if (fist === 'open') return null
  const moving = fist === 'shaking'
  return (
    <div className="absolute start-0 top-0" style={{ transform: `translate(${String(x)}px, ${String(y)}px)` }}>
      <div ref={root}>
      {[RATTLE_A, RATTLE_B].map((frames, i) => (
        <div key={`d${String(i)}`} className="absolute" style={{ width: SIZE, height: SIZE, left: i === 0 ? -SIZE - 2 : 2, top: -SIZE / 2, perspective: '500px' }}>
          <Act kf={moving ? frames : [frames[0] ?? {}, frames[0] ?? {}]} ms={moving ? 300 : 1} loop={moving} className="preserve-3d size-full">
            <DieCube value={faces[i] ?? 1} size={SIZE} yaw={0} />
          </Act>
        </div>
      ))}
      </div>
    </div>
  )
}
