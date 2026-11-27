import { oval } from '../geometry'
import type { FaceLook } from '../looks'

/** A button nose, a hook of a nose, or a big round one. */
export function Nose({ look }: { look: FaceLook }) {
  if (look.nose === 'hook') {
    return <path d="M50.6 43.6Q48.6 50 46.8 52.4Q48.6 55 52.6 53.6" fill="none" strokeWidth={2.4} />
  }
  const big = look.nose === 'big'
  return <path d={oval(50, big ? 51 : 51.6, big ? 5 : 3.3, big ? 4 : 2.7)} fill={look.skin.shade} strokeWidth={2} />
}
