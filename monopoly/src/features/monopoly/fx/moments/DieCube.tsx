import { PIPS } from '../data/pips'
import { FACE_PLACE, FACE_TURN } from '../lib/dice-path'
import { px } from '../lib/css'

interface Props {
  value: number
  size: number
  /** A small turn round the eye's axis, so two dice never lie alike. */
  yaw: number
}

/** A real cube: six ivory faces with lapis pips, three planes inside to fill its rounded corners. */
export function DieCube({ value, size, yaw }: Props) {
  const half = px(size / 2)
  return (
    <div className="preserve-3d relative size-full" style={{ transform: `rotateZ(${String(yaw)}deg) ${FACE_TURN[value] ?? ''}` }}>
      {/* The core: seen only at the corners, where the faces' radius leaves a gap. */}
      <span className="absolute inset-0.5 bg-paper-deep" />
      <span className="absolute inset-0.5 bg-paper-deep" style={{ transform: 'rotateY(90deg)' }} />
      <span className="absolute inset-0.5 bg-paper-deep" style={{ transform: 'rotateX(90deg)' }} />
      {FACE_PLACE.map(([face, turn]) => (
        <span
          key={face}
          className="backface-hidden absolute inset-0 grid grid-cols-3 grid-rows-3 rounded-control border border-paper-soft/30 bg-radial from-paper-lit from-40% to-paper-deep p-1"
          style={{ transform: `${turn}translateZ(${half})` }}
        >
          {PIPS[face]?.map((on, i) => (
            <span key={`c${String(i)}`} className="flex items-center justify-center">
              {on && <span className="size-3/4 rounded-full bg-velvet shadow-key-pressed" />}
            </span>
          ))}
        </span>
      ))}
    </div>
  )
}
