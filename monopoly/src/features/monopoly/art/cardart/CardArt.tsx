import type { ComponentType } from 'react'
import type { CardArtId } from '@shared/data/cards'
import { ArtBank } from './ArtBank'
import { ArtBulb } from './ArtBulb'
import { ArtCake } from './ArtCake'
import { ArtCar } from './ArtCar'
import { ArtDeed } from './ArtDeed'
import { ArtDoctor } from './ArtDoctor'
import { ArtDolma } from './ArtDolma'
import { ArtEidiya } from './ArtEidiya'
import { ArtFalls } from './ArtFalls'
import { ArtFight } from './ArtFight'
import { ArtGenerator } from './ArtGenerator'
import { ArtGo } from './ArtGo'
import { ArtInherit } from './ArtInherit'
import { ArtIshtar } from './ArtIshtar'
import { ArtJamiya } from './ArtJamiya'
import { ArtKey } from './ArtKey'
import { ArtMukhtar } from './ArtMukhtar'
import { ArtNeighbour } from './ArtNeighbour'
import { ArtPhone } from './ArtPhone'
import { ArtPolice } from './ArtPolice'
import { ArtRefund } from './ArtRefund'
import { ArtRepair } from './ArtRepair'
import { ArtRoadworks } from './ArtRoadworks'
import { ArtSchool } from './ArtSchool'
import { ArtSpeed } from './ArtSpeed'
import { ArtStall } from './ArtStall'
import { ArtTower } from './ArtTower'
import { ArtTrain } from './ArtTrain'
import type { CardArtProps } from './CardSvg'

const ARTS: Readonly<Record<CardArtId, ComponentType<CardArtProps>>> = {
  tower: ArtTower,
  go: ArtGo,
  falls: ArtFalls,
  ishtar: ArtIshtar,
  train: ArtTrain,
  bulb: ArtBulb,
  stall: ArtStall,
  key: ArtKey,
  phone: ArtPhone,
  police: ArtPolice,
  repair: ArtRepair,
  speed: ArtSpeed,
  mukhtar: ArtMukhtar,
  deed: ArtDeed,
  bank: ArtBank,
  doctor: ArtDoctor,
  car: ArtCar,
  fight: ArtFight,
  jamiya: ArtJamiya,
  refund: ArtRefund,
  cake: ArtCake,
  eidiya: ArtEidiya,
  generator: ArtGenerator,
  school: ArtSchool,
  neighbour: ArtNeighbour,
  roadworks: ArtRoadworks,
  dolma: ArtDolma,
  inherit: ArtInherit,
}

/** The picture on a card's face, by the card's `art`. Its one loop runs under `.live`. */
export function CardArt({ id, className, style }: CardArtProps & { id: CardArtId }) {
  const Art = ARTS[id]
  return <Art className={className} style={style} />
}
