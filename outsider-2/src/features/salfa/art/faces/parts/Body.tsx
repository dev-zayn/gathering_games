import { ring } from '../geometry'
import type { FaceLook } from '../looks'

const NECK = 'M42.5 56V86H57.5V56Z'
const LEFT = 'M5 106V97C6 85 20 77.5 37 76'
const RIGHT = 'H63C80 77.5 94 85 95 97V106Z'
const SHADE = 'M71 78.6C82.5 81.5 93.5 87.5 95 97V106H77C79 95 77 85.5 71 78.6Z'

/** The shoulders, the neck and the neckline: a tee's round collar, a dishdasha's band,
 *  a shirt and tie, an afandi's jacket. */
export function Body({ look }: { look: FaceLook }) {
  const { shirt, collar } = look
  const neck = collar !== 'abaya' && <path d={NECK} fill={look.skin.shade} />
  const shade = <path d={SHADE} fill={shirt.shade} stroke="none" />

  if (collar === 'lapel') {
    return (
      <>
        {neck}
        <path d="M40 74L50 99L60 74Z" fill="#fffaf0" />
        <path d="M48.3 79H51.7L52.6 95L50 98L47.4 95Z" fill="#b0303a" strokeWidth={2} />
        <path d={`${LEFT}H41L50 98L59 76${RIGHT}`} fill={shirt.base} />
        {shade}
        <path
          d="M41 76L50 98L45.5 89.5L40 87.5L42.6 84L37.5 77ZM59 76L50 98L54.5 89.5L60 87.5L57.4 84L62.5 77Z"
          fill={shirt.shade}
          strokeWidth={2}
        />
        <path d="M69.4 88.6L71.6 84.4L74 87L77.2 84.8L77.6 88.6Z" fill="#f6b23a" strokeWidth={1.8} />
      </>
    )
  }

  if (collar === 'tie') {
    return (
      <>
        {neck}
        <path d={`${LEFT}H41.5L50 84L58.5 76${RIGHT}`} fill={shirt.base} />
        {shade}
        <path d="M48 79.5H52L51.3 83L53.4 98L50 102L46.6 98L48.7 83Z" fill="#b0303a" />
        <path d="M47.8 90.5L52.4 88M47.3 96L52.9 93.5" fill="none" stroke="#f6b23a" strokeWidth={1.8} />
        <path d="M41.5 73.5L49.4 80.6L45 86ZM58.5 73.5L50.6 80.6L55 86Z" fill={shirt.lit} strokeWidth={2.2} />
      </>
    )
  }

  if (collar === 'dishdasha') {
    return (
      <>
        {neck}
        <path d={`${LEFT}${RIGHT}`} fill={shirt.base} />
        {shade}
        <path d="M50 81V106" fill="none" stroke={shirt.shade} strokeWidth={2.2} />
        <path d="M41.5 71.5Q50 76.5 58.5 71.5L59.5 77Q50 83 40.5 77Z" fill={shirt.lit} strokeWidth={2.2} />
        <path d={ring(50, 86, 1.6) + ring(50, 93, 1.6)} fill={shirt.shade} strokeWidth={1.6} />
      </>
    )
  }

  if (collar === 'abaya') {
    return (
      <>
        <path d={`${LEFT}${RIGHT}`} fill={shirt.base} />
        {shade}
      </>
    )
  }

  // a tee, or a dress with a scoop neck and a trim
  const scoop = collar === 'dress' ? 'H39.5Q50 90 60.5 76' : 'H41Q50 84 59 76'
  const trim = collar === 'dress' ? 'M40.8 77.6Q50 87.6 59.2 77.6' : 'M42.4 77.4Q50 82.4 57.6 77.4'
  return (
    <>
      {neck}
      <path d={`${LEFT}${scoop}${RIGHT}`} fill={shirt.base} />
      {shade}
      <path d={trim} fill="none" stroke={collar === 'dress' ? shirt.lit : shirt.shade} strokeWidth={2.6} />
    </>
  )
}
