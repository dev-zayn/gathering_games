import type { FaceLook } from '../looks'

/** What a head wears is drawn in two layers: behind the head (a drape, a bun, a
 *  cap's brim) and over it (the hair, the hat, the hijab's rim). `pat` is the id of
 *  the shemagh's checks. */
export interface WearProps {
  look: FaceLook
  layer: 'back' | 'front'
  pat: string
}
