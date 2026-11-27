// The twelve faces round the rug: what each one is made of. `Face` builds every
// look from the same parts, so every look wears every mood.

export type Headwear =
  | 'shemagh'
  | 'hijab'
  | 'cap'
  | 'bald'
  | 'bun'
  | 'parted'
  | 'taqiya'
  | 'spiky'
  | 'sidara'
  | 'fota'
export type FacialHair = 'none' | 'moustache' | 'handlebar' | 'beard' | 'pencil'
export type Glasses = 'none' | 'round' | 'square'
export type Collar = 'dishdasha' | 'abaya' | 'tee' | 'tie' | 'lapel' | 'dress'
export type FaceShape = 'oval' | 'round' | 'square' | 'long'
export type Nose = 'button' | 'hook' | 'big'
export type Extra = 'wrinkles' | 'freckles' | 'hoops' | 'mole' | 'gap' | 'bigEars' | 'lashes'

/** Three tones of one thing: the colour, its shadow, its highlight. */
export interface Tones {
  base: string
  shade: string
  lit: string
}

export interface FaceLook {
  /** The character's Arabic name. */
  name: string
  /** The seat's cushion colour, and a darker tone of it for the cushion's shade. */
  seat: string
  seatShade: string
  /** `lit` is the cheeks' blush. */
  skin: Tones
  shape: FaceShape
  head: Headwear
  /** The hijab, the shemagh, the cap: whatever the head wears. */
  wrap: Tones
  /** Hair and brows. */
  hair: string
  facialHair: FacialHair
  /** The moustache's or the beard's colour. */
  beard: string
  glasses: Glasses
  shirt: Tones
  collar: Collar
  nose: Nose
  /** 1 is the usual eye; bigger is wider-eyed. */
  eyes: number
  /** The brows' thickness. */
  brow: number
  extras: readonly Extra[]
}

const SKIN = {
  peach: { base: '#f9d7b8', shade: '#e6b08a', lit: '#f59a8a' },
  light: { base: '#f2c6a0', shade: '#d9a077', lit: '#ee8c7a' },
  wheat: { base: '#e5b183', shade: '#c88d5d', lit: '#e47d6a' },
  tan: { base: '#d29866', shade: '#b07648', lit: '#d96a58' },
  brown: { base: '#b37749', shade: '#8e5932', lit: '#cc5e4c' },
  deep: { base: '#8f5a37', shade: '#6c3f25', lit: '#b44c3c' },
} as const

const BLACK = '#2b211d'
const NO_WRAP: Tones = { base: '#2b211d', shade: '#1a1310', lit: '#4a3a33' }

export const FACE_LOOKS: readonly FaceLook[] = [
  {
    name: 'الحجّي',
    seat: '#f6b23a',
    seatShade: '#c47f12',
    skin: SKIN.tan,
    shape: 'long',
    head: 'shemagh',
    wrap: { base: '#fffaf0', shade: '#e3d9c6', lit: '#2a1a14' },
    hair: '#a39b92',
    facialHair: 'moustache',
    beard: '#d6d0c7',
    glasses: 'none',
    shirt: { base: '#efe9dd', shade: '#cfc5b2', lit: '#ffffff' },
    collar: 'dishdasha',
    nose: 'hook',
    eyes: 0.95,
    brow: 3.4,
    extras: ['wrinkles'],
  },
  {
    name: 'أم علي',
    seat: '#58b7e6',
    seatShade: '#2f86b5',
    skin: SKIN.light,
    shape: 'round',
    head: 'hijab',
    wrap: { base: '#342b38', shade: '#211b24', lit: '#5a4d60' },
    hair: '#6f645f',
    facialHair: 'none',
    beard: BLACK,
    glasses: 'round',
    shirt: { base: '#342b38', shade: '#211b24', lit: '#5a4d60' },
    collar: 'abaya',
    nose: 'button',
    eyes: 0.95,
    brow: 2.8,
    extras: ['wrinkles'],
  },
  {
    name: 'حمّودي',
    seat: '#8a4fa8',
    seatShade: '#5e2f7a',
    skin: SKIN.wheat,
    shape: 'oval',
    head: 'cap',
    wrap: { base: '#e2453a', shade: '#a82a22', lit: '#ff7a68' },
    hair: BLACK,
    facialHair: 'none',
    beard: BLACK,
    glasses: 'none',
    shirt: { base: '#f6b23a', shade: '#c47f12', lit: '#ffd06b' },
    collar: 'tee',
    nose: 'button',
    eyes: 1,
    brow: 3.4,
    extras: [],
  },
  {
    name: 'زينب',
    seat: '#8aa13a',
    seatShade: '#5f7322',
    skin: SKIN.wheat,
    shape: 'oval',
    head: 'hijab',
    wrap: { base: '#7fd4b4', shade: '#4aa886', lit: '#bdf0dc' },
    hair: BLACK,
    facialHair: 'none',
    beard: BLACK,
    glasses: 'none',
    shirt: { base: '#f3a35f', shade: '#cf7a3a', lit: '#ffc890' },
    collar: 'abaya',
    nose: 'button',
    eyes: 1.3,
    brow: 2.8,
    extras: ['lashes'],
  },
  {
    name: 'أبو شوارب',
    seat: '#f07c2a',
    seatShade: '#b65414',
    skin: SKIN.brown,
    shape: 'square',
    head: 'bald',
    wrap: NO_WRAP,
    hair: '#231a16',
    facialHair: 'handlebar',
    beard: '#231a16',
    glasses: 'none',
    shirt: { base: '#58b7e6', shade: '#3186b3', lit: '#9ad8f5' },
    collar: 'tee',
    nose: 'big',
    eyes: 0.9,
    brow: 5.2,
    extras: [],
  },
  {
    name: 'ريم',
    seat: '#138a9e',
    seatShade: '#0b5f6e',
    skin: SKIN.tan,
    shape: 'oval',
    head: 'bun',
    wrap: { base: '#e23a55', shade: '#9e1832', lit: '#ff6b81' },
    hair: '#2e1f1a',
    facialHair: 'none',
    beard: BLACK,
    glasses: 'none',
    shirt: { base: '#ef7f6b', shade: '#c4554a', lit: '#ffab9a' },
    collar: 'dress',
    nose: 'button',
    eyes: 1.1,
    brow: 2.8,
    extras: ['hoops', 'lashes'],
  },
  {
    name: 'الأستاذ',
    seat: '#e86aa6',
    seatShade: '#b43f7a',
    skin: SKIN.light,
    shape: 'long',
    head: 'parted',
    wrap: NO_WRAP,
    hair: '#3a2a22',
    facialHair: 'none',
    beard: BLACK,
    glasses: 'square',
    shirt: { base: '#d6ebf5', shade: '#a2c8dc', lit: '#ffffff' },
    collar: 'tie',
    nose: 'hook',
    eyes: 0.9,
    brow: 3.2,
    extras: [],
  },
  {
    name: 'أبو جاسم',
    seat: '#9a5b34',
    seatShade: '#6b3a1d',
    skin: SKIN.deep,
    shape: 'round',
    head: 'taqiya',
    wrap: { base: '#fffaf0', shade: '#e0d4bd', lit: '#ffffff' },
    hair: '#2b1d18',
    facialHair: 'beard',
    beard: '#3d2a22',
    glasses: 'none',
    shirt: { base: '#d8d1c2', shade: '#b0a690', lit: '#f2ede2' },
    collar: 'dishdasha',
    nose: 'big',
    eyes: 1,
    brow: 3.8,
    extras: [],
  },
  {
    name: 'نور',
    seat: '#4a63c4',
    seatShade: '#2b3f8f',
    skin: SKIN.peach,
    shape: 'round',
    head: 'hijab',
    wrap: { base: '#f49ab8', shade: '#d4698f', lit: '#ffc9da' },
    hair: '#3a2a22',
    facialHair: 'none',
    beard: BLACK,
    glasses: 'none',
    shirt: { base: '#fffaf0', shade: '#e3d6bd', lit: '#ffffff' },
    collar: 'abaya',
    nose: 'button',
    eyes: 1.1,
    brow: 2.6,
    extras: ['freckles', 'lashes'],
  },
  {
    name: 'سجّاد',
    seat: '#c9cf3a',
    seatShade: '#8f9420',
    skin: SKIN.tan,
    shape: 'round',
    head: 'spiky',
    wrap: NO_WRAP,
    hair: '#33241d',
    facialHair: 'none',
    beard: BLACK,
    glasses: 'none',
    shirt: { base: '#58b7e6', shade: '#3186b3', lit: '#fffaf0' },
    collar: 'tee',
    nose: 'button',
    eyes: 1.15,
    brow: 3,
    extras: ['gap', 'bigEars'],
  },
  {
    name: 'الأفندي',
    seat: '#ef7f6b',
    seatShade: '#b8503e',
    skin: SKIN.peach,
    shape: 'long',
    head: 'sidara',
    wrap: { base: '#26222b', shade: '#151217', lit: '#55505e' },
    hair: '#8a837c',
    facialHair: 'pencil',
    beard: '#2b211d',
    glasses: 'none',
    shirt: { base: '#3d4157', shade: '#2a2c3e', lit: '#5a5f7c' },
    collar: 'lapel',
    nose: 'hook',
    eyes: 0.9,
    brow: 3,
    extras: [],
  },
  {
    name: 'خالة سعدية',
    seat: '#6b7a8f',
    seatShade: '#48546a',
    skin: SKIN.brown,
    shape: 'round',
    head: 'fota',
    wrap: { base: '#f6b23a', shade: '#c47f12', lit: '#e23a55' },
    hair: '#2b211d',
    facialHair: 'none',
    beard: BLACK,
    glasses: 'none',
    shirt: { base: '#8a4fa8', shade: '#5e2f7a', lit: '#b682cf' },
    collar: 'dress',
    nose: 'button',
    eyes: 1,
    brow: 3,
    extras: ['mole', 'lashes'],
  },
]

export const LOOK_COUNT = 12

/** A look by any number: it wraps round the twelve. */
export function lookOf(look: number): FaceLook {
  const i = ((Math.trunc(look) % LOOK_COUNT) + LOOK_COUNT) % LOOK_COUNT
  const found = FACE_LOOKS[Number.isFinite(i) ? i : 0]
  if (!found) throw new Error(`no look ${String(look)}`)
  return found
}
