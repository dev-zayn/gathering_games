import type { Figure } from '../tones'
import type { SealId } from '@shared/run/types'
import * as beasts from './emblems-beasts'
import * as gods from './emblems-gods'
import * as people from './emblems-people'
import * as things from './emblems-things'

/** Every seal's emblem. */
export const EMBLEMS: Record<SealId, Figure> = {
  scribe: things.scribe,
  farmer: things.farmer,
  ishtar: gods.ishtar,
  shamash: gods.shamash,
  sin: gods.sin,
  marduk: gods.marduk,
  enkidu: people.enkidu,
  rivers: things.rivers,
  pebbles: things.pebbles,
  priestess: people.priestess,
  merchant: things.merchant,
  caravan: beasts.caravan,
  bricks: things.bricks,
  dawn: things.dawn,
  silent: people.silent,
  trio: gods.trio,
  ziggurat: beasts.ziggurat,
  gardens: beasts.gardens,
  palm: beasts.palm,
  sixty: gods.sixty,
  eclipse: gods.eclipse,
  knuckles: things.knuckles,
  treasury: things.treasury,
  bag: things.bag,
  porter: people.porter,
  echo: gods.echo,
  lamassu: beasts.lamassu,
  hammurabi: things.hammurabi,
  gilgamesh: people.gilgamesh,
  nebuchadnezzar: people.nebuchadnezzar,
  tiamat: beasts.tiamat,
  epic: things.epic,
}
