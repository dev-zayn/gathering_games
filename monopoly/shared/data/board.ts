// The board: forty spaces, walked clockwise from انطلق. The prices, rents and
// building costs are the box's title deeds; the places are Iraq's. A space's
// index is the space on the wire, so never reorder them.

export type GroupId = 'souq' | 'water' | 'ancient' | 'basra' | 'north' | 'culture' | 'tigris' | 'capital'

export type LandmarkId =
  | 'go' | 'chest' | 'chance' | 'jail' | 'garage' | 'goToJail' | 'incomeTax' | 'luxuryTax'
  | 'station' | 'electric' | 'water'
  | 'ghazl' | 'safafeer'
  | 'marshes' | 'habbaniyah' | 'shatt'
  | 'ishtar' | 'ur' | 'malwiya'
  | 'sayyab' | 'sindbad' | 'hunood'
  | 'mosulForest' | 'erbil' | 'gaillyAliBeg'
  | 'mutanabbi' | 'qishla' | 'freedom'
  | 'abuNuwas' | 'karrada' | 'rasheed'
  | 'princesses' | 'baghdadTower'

export interface Street {
  kind: 'street'
  name: string
  art: LandmarkId
  group: GroupId
  price: number
  /** Rent with 0, 1, 2, 3, 4 houses, then a hotel. The bare rent doubles with the whole set unmortgaged. */
  rent: readonly [number, number, number, number, number, number]
  /** One house; a hotel costs the same plus the four houses back. */
  build: number
}
export interface Station { kind: 'station'; name: string; art: 'station'; price: 200 }
export interface Utility { kind: 'utility'; name: string; art: 'electric' | 'water'; price: 150 }
export interface Special {
  kind: 'go' | 'chest' | 'chance' | 'tax' | 'jail' | 'parking' | 'goToJail'
  name: string
  art: LandmarkId
  /** Tax only. */
  amount?: number
}
export type Space = Street | Station | Utility | Special
export type Deed = Street | Station | Utility

const street = (name: string, art: LandmarkId, group: GroupId, price: number, rent: Street['rent'], build: number): Street => ({ kind: 'street', name, art, group, price, rent, build })
const station = (name: string): Station => ({ kind: 'station', name, art: 'station', price: 200 })

export const BOARD: readonly Space[] = [
  /*  0 */ { kind: 'go', name: 'انطلق', art: 'go' },
  /*  1 */ street('سوگ الغزل', 'ghazl', 'souq', 60, [2, 10, 30, 90, 160, 250], 50),
  /*  2 */ { kind: 'chest', name: 'الجمعية', art: 'chest' },
  /*  3 */ street('سوگ الصفافير', 'safafeer', 'souq', 60, [4, 20, 60, 180, 320, 450], 50),
  /*  4 */ { kind: 'tax', name: 'ضريبة الدخل', art: 'incomeTax', amount: 200 },
  /*  5 */ station('محطة بغداد'),
  /*  6 */ street('الأهوار', 'marshes', 'water', 100, [6, 30, 90, 270, 400, 550], 50),
  /*  7 */ { kind: 'chance', name: 'بختك', art: 'chance' },
  /*  8 */ street('بحيرة الحبانية', 'habbaniyah', 'water', 100, [6, 30, 90, 270, 400, 550], 50),
  /*  9 */ street('شط العرب', 'shatt', 'water', 120, [8, 40, 100, 300, 450, 600], 50),
  /* 10 */ { kind: 'jail', name: 'التوقيف', art: 'jail' },
  /* 11 */ street('بوابة عشتار', 'ishtar', 'ancient', 140, [10, 50, 150, 450, 625, 750], 100),
  /* 12 */ { kind: 'utility', name: 'الكهرباء الوطنية', art: 'electric', price: 150 },
  /* 13 */ street('زقورة أور', 'ur', 'ancient', 140, [10, 50, 150, 450, 625, 750], 100),
  /* 14 */ street('ملوية سامراء', 'malwiya', 'ancient', 160, [12, 60, 180, 500, 700, 900], 100),
  /* 15 */ station('محطة الموصل'),
  /* 16 */ street('كورنيش البصرة', 'sayyab', 'basra', 180, [14, 70, 200, 550, 750, 950], 100),
  /* 17 */ { kind: 'chest', name: 'الجمعية', art: 'chest' },
  /* 18 */ street('جزيرة السندباد', 'sindbad', 'basra', 180, [14, 70, 200, 550, 750, 950], 100),
  /* 19 */ street('سوگ الهنود', 'hunood', 'basra', 200, [16, 80, 220, 600, 800, 1000], 100),
  /* 20 */ { kind: 'parking', name: 'الگراج', art: 'garage' },
  /* 21 */ street('غابات الموصل', 'mosulForest', 'north', 220, [18, 90, 250, 700, 875, 1050], 150),
  /* 22 */ { kind: 'chance', name: 'بختك', art: 'chance' },
  /* 23 */ street('قلعة أربيل', 'erbil', 'north', 220, [18, 90, 250, 700, 875, 1050], 150),
  /* 24 */ street('گلي علي بيگ', 'gaillyAliBeg', 'north', 240, [20, 100, 300, 750, 925, 1100], 150),
  /* 25 */ station('محطة السماوة'),
  /* 26 */ street('شارع المتنبي', 'mutanabbi', 'culture', 260, [22, 110, 330, 800, 975, 1150], 150),
  /* 27 */ street('القشلة', 'qishla', 'culture', 260, [22, 110, 330, 800, 975, 1150], 150),
  /* 28 */ { kind: 'utility', name: 'إسالة الماء', art: 'water', price: 150 },
  /* 29 */ street('نصب الحرية', 'freedom', 'culture', 280, [24, 120, 360, 850, 1025, 1200], 150),
  /* 30 */ { kind: 'goToJail', name: 'روح للتوقيف', art: 'goToJail' },
  /* 31 */ street('شارع أبو نؤاس', 'abuNuwas', 'tigris', 300, [26, 130, 390, 900, 1100, 1275], 200),
  /* 32 */ street('الكرادة', 'karrada', 'tigris', 300, [26, 130, 390, 900, 1100, 1275], 200),
  /* 33 */ { kind: 'chest', name: 'الجمعية', art: 'chest' },
  /* 34 */ street('شارع الرشيد', 'rasheed', 'tigris', 320, [28, 150, 450, 1000, 1200, 1400], 200),
  /* 35 */ station('محطة البصرة'),
  /* 36 */ { kind: 'chance', name: 'بختك', art: 'chance' },
  /* 37 */ street('شارع الأميرات', 'princesses', 'capital', 350, [35, 175, 500, 1100, 1300, 1500], 200),
  /* 38 */ { kind: 'tax', name: 'ضريبة الكشخة', art: 'luxuryTax', amount: 100 },
  /* 39 */ street('برج بغداد', 'baghdadTower', 'capital', 400, [50, 200, 600, 1400, 1700, 2000], 200),
]

export const GROUPS: Readonly<Record<GroupId, { name: string; color: string; ink: string }>> = {
  souq: { name: 'السواگ', color: '#8a5a34', ink: '#fff4dc' },
  water: { name: 'المي', color: '#59c3e8', ink: '#08303f' },
  ancient: { name: 'الآثار', color: '#e0559a', ink: '#fff' },
  basra: { name: 'البصرة', color: '#f08a24', ink: '#2c1400' },
  north: { name: 'الشمال', color: '#d8342c', ink: '#fff' },
  culture: { name: 'الثقافة', color: '#f4c92f', ink: '#2a1c10' },
  tigris: { name: 'دجلة', color: '#1f9d55', ink: '#fff' },
  capital: { name: 'العاصمة', color: '#2450c4', ink: '#fff' },
}

/** Each colour group's spaces, cheapest first. */
export const GROUP_TILES: Readonly<Record<GroupId, readonly number[]>> = {
  souq: [1, 3], water: [6, 8, 9], ancient: [11, 13, 14], basra: [16, 18, 19],
  north: [21, 23, 24], culture: [26, 27, 29], tigris: [31, 32, 34], capital: [37, 39],
}
export const GROUP_ORDER: readonly GroupId[] = ['souq', 'water', 'ancient', 'basra', 'north', 'culture', 'tigris', 'capital']

export const STATIONS: readonly number[] = [5, 15, 25, 35]
export const UTILITIES: readonly number[] = [12, 28]
/** Every space with a title deed. */
export const DEEDS: readonly number[] = BOARD.flatMap((s, i) => (s.kind === 'street' || s.kind === 'station' || s.kind === 'utility' ? [i] : []))

export const JAIL = 10
export const GO = 0
export const GO_TO_JAIL = 30
export const SPACES = 40

export const START_CASH = 1500
export const GO_PAY = 200
export const BAIL = 50
export const HOUSES = 32
export const HOTELS = 12
export const BID_START = 10
/** A hotel is level 5. */
export const HOTEL_LEVEL = 5
export const STATION_RENT: readonly number[] = [0, 25, 50, 100, 200]
export const UTILITY_TIMES: readonly number[] = [0, 4, 10]

export const deedAt = (tile: number): Deed | null => {
  const s = BOARD[tile]
  return s && (s.kind === 'street' || s.kind === 'station' || s.kind === 'utility') ? s : null
}
export const streetAt = (tile: number): Street | null => {
  const s = BOARD[tile]
  return s?.kind === 'street' ? s : null
}
/** The deed's mortgage: half its price. */
export const mortgageOf = (d: Deed): number => d.price / 2
/** The price printed for lifting it: the mortgage and a tenth, rounded up. */
export const unmortgageOf = (d: Deed): number => Math.ceil((d.price / 2) * 1.1)
