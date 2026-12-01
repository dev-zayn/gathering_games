// The gods' and the sky's emblems: Ishtar, Shamash, Sin, Marduk, the triad, the
// eclipse, the sixty, the echo. Each a relief figure on the seal's face (x 24–76, y 22–80).
import { around, circle, polar, star } from '../geom'
import { SUIT_PATH } from '../cards/suits'
import type { Figure } from '../tones'
import { arcBand, place, ring, wedge } from './shapes'

export const ishtar: Figure = {
  parts: [star(50, 51, 8, 27, 11.5)],
  cuts: circle(50, 51, 6),
}

export const shamash: Figure = {
  parts: [place(SUIT_PATH.sun, 2.35, 50 - 12 * 2.35, 51 - 12 * 2.35)],
  cuts: circle(50, 51, 9.5),
}

export const sin: Figure = {
  parts: [place(SUIT_PATH.moon, 2.45, 50 - 12 * 2.45, 50 - 12 * 2.45)],
}

export const marduk: Figure = {
  parts: [place(SUIT_PATH.spade, 2.45, 50 - 12 * 2.45, 51 - 12 * 2.45)],
  cuts: 'M50 52V68',
}

// The triad: Ishtar's star above, Sin's crescent and Shamash's rayed disk below.
export const trio: Figure = {
  parts: [
    star(50, 33, 8, 14.5, 6),
    place(SUIT_PATH.moon, 1.4, 34 - 12 * 1.4, 63 - 12 * 1.4),
    circle(66, 64, 8) + around(8, (deg) => wedge(...polar(66, 64, 8, deg), 5, deg, 1.1)),
  ],
  cuts: circle(66, 64, 4.2),
}

// The sun's disk with straight rays, a dark moon eating into it.
export const eclipse: Figure = {
  parts: [circle(48, 54, 17) + around(8, (deg) => wedge(...polar(48, 54, 16, deg), 7, deg, 1.3))],
  holes: circle(56, 47, 14),
  lights: 'M44 40Q47 54 60 60',
}

// The sexagesimal 60: one upright wedge in a ring.
export const sixty: Figure = {
  parts: [ring(50, 51, 26, 19.5), wedge(50, 33, 20, 180, 1.95)],
}

// A voice and its echo: arcs spreading both ways from a point.
export const echo: Figure = {
  parts: [
    circle(50, 51, 6),
    arcBand(50, 51, 15, 5.5, 50, 130) + arcBand(50, 51, 15, 5.5, 230, 310),
    arcBand(50, 51, 25.5, 5, 55, 125) + arcBand(50, 51, 25.5, 5, 235, 305),
  ],
}
