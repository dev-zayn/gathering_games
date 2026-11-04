import { Hammer } from '../art/Hammer'
import { deg, px } from '../lib/css'
import { Act } from './Act'
import { PoofAt } from './PoofAt'

interface Props {
  x: number
  y: number
  ms: number
  big: boolean
}

/** A hammer taps twice beside the rising house, and a puff comes off. */
export function BuiltTap({ x, y, ms, big }: Props) {
  const pose = (r: number) => `translate(${px(x + 12)}, ${px(y - 34)}) rotate(${deg(r)})`
  return (
    <>
      <Act
        kf={[
          { offset: 0, opacity: 0, transform: pose(-60) },
          { offset: 0.14, opacity: 1, transform: pose(-44) },
          { offset: 0.26, opacity: 1, transform: pose(18) },
          { offset: 0.38, opacity: 1, transform: pose(-40) },
          { offset: 0.5, opacity: 1, transform: pose(18) },
          { offset: 0.74, opacity: 1, transform: pose(-6) },
          { offset: 1, opacity: 0, transform: pose(-30) },
        ]}
        ms={ms}
        rest={4}
        className="absolute start-0 top-0 size-9 origin-bottom-right"
      >
        <Hammer className="size-full" />
      </Act>
      <PoofAt x={x} y={y - 10} ms={ms * 0.5} delay={ms * 0.26} kind={big ? 'spark' : 'dust'} size={big ? 'size-28' : 'size-12'} />
    </>
  )
}
