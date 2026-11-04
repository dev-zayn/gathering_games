import { createElement, type ComponentType, type CSSProperties } from 'react'
import type { LandmarkId } from '@shared/data/board'
import type { ArtProps } from './ink'

import { Go } from './Go'
import { Chest } from './Chest'
import { Chance } from './Chance'
import { Jail } from './Jail'
import { Garage } from './Garage'
import { GoToJail } from './GoToJail'
import { IncomeTax } from './IncomeTax'
import { LuxuryTax } from './LuxuryTax'
import { Station } from './Station'
import { Electric } from './Electric'
import { Water } from './Water'
import { Ghazl } from './Ghazl'
import { Safafeer } from './Safafeer'
import { Marshes } from './Marshes'
import { Habbaniyah } from './Habbaniyah'
import { Shatt } from './Shatt'
import { Ishtar } from './Ishtar'
import { Ur } from './Ur'
import { Malwiya } from './Malwiya'
import { Sayyab } from './Sayyab'
import { Sindbad } from './Sindbad'
import { Hunood } from './Hunood'
import { MosulForest } from './MosulForest'
import { Erbil } from './Erbil'
import { GaillyAliBeg } from './GaillyAliBeg'
import { Mutanabbi } from './Mutanabbi'
import { Qishla } from './Qishla'
import { Freedom } from './Freedom'
import { AbuNuwas } from './AbuNuwas'
import { Karrada } from './Karrada'
import { Rasheed } from './Rasheed'
import { Princesses } from './Princesses'
import { BaghdadTower } from './BaghdadTower'

const ART: Readonly<Record<LandmarkId, ComponentType<ArtProps>>> = {
  go: Go,
  chest: Chest,
  chance: Chance,
  jail: Jail,
  garage: Garage,
  goToJail: GoToJail,
  incomeTax: IncomeTax,
  luxuryTax: LuxuryTax,
  station: Station,
  electric: Electric,
  water: Water,
  ghazl: Ghazl,
  safafeer: Safafeer,
  marshes: Marshes,
  habbaniyah: Habbaniyah,
  shatt: Shatt,
  ishtar: Ishtar,
  ur: Ur,
  malwiya: Malwiya,
  sayyab: Sayyab,
  sindbad: Sindbad,
  hunood: Hunood,
  mosulForest: MosulForest,
  erbil: Erbil,
  gaillyAliBeg: GaillyAliBeg,
  mutanabbi: Mutanabbi,
  qishla: Qishla,
  freedom: Freedom,
  abuNuwas: AbuNuwas,
  karrada: Karrada,
  rasheed: Rasheed,
  princesses: Princesses,
  baghdadTower: BaghdadTower,
}

/** The small painted scene of a space on the board. */
export function Landmark({ id, className, style }: { id: LandmarkId; className?: string; style?: CSSProperties }) {
  return createElement(ART[id], { className, style })
}
