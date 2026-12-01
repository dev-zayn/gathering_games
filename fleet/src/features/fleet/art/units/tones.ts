import { P } from '../palette'

/** Which side a craft is drawn for: this side's navy grey, the enemy's olive drab,
 *  or a wreck's char. */
export type UnitTone = 'friend' | 'foe' | 'wreck'

/** A craft's paints. `body` / `shade` / `light` are the hull's three tones (the
 *  light from the top of the picture), `dark` its gun-metal parts, `pale` the raised
 *  parts that catch the light, `mark` its stencil markings. */
export interface Tone {
  body: string
  shade: string
  light: string
  dark: string
  deep: string
  pale: string
  shine: string
  mark: string
  glass: string
  glint: string
  line: string
}

export const TONES: Readonly<Record<UnitTone, Tone>> = {
  friend: {
    body: P.friend,
    shade: P.friendDeep,
    light: P.friendLit,
    dark: P.friendDark,
    deep: '#262f36',
    pale: P.friendLit,
    shine: P.white,
    mark: P.yellow,
    glass: P.panelDeep,
    glint: P.cyan,
    line: P.ink,
  },
  foe: {
    body: P.foe,
    shade: P.foeDeep,
    light: P.foeLit,
    dark: P.foeDark,
    deep: '#24231a',
    pale: P.foeLit,
    shine: '#cdc98f',
    mark: P.yellow,
    glass: P.panelDeep,
    glint: P.cyan,
    line: P.ink,
  },
  wreck: {
    body: P.wreckHull,
    shade: P.wreck,
    light: P.wreckLit,
    dark: P.wreckDark,
    deep: P.wreckDeep,
    pale: P.wreckLit,
    shine: '#7d746b',
    mark: P.yellowDeep,
    glass: P.ink,
    glint: P.redDeep,
    line: P.ink,
  },
}
