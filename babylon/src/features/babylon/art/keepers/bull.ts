import type { Figure } from '../tones'
import { curl } from './marks'

// The Ishtar Gate's aurochs, the Bull of Heaven: walking left, a great horn curving
// forward and up, a hump at the withers, slim legs on hooves, the tail hanging.
// The keeper's 100-unit square, feet on y = 84.

const TAIL =
  'M87 35C92 38 93.5 46 93 56L93.4 61Q95.4 65 93.4 70Q91 71.5 89.6 68.5Q89 64.5 90.4 61L90.6 56C90.8 47 89.8 42 86 39Z'
const FAR_FORE = 'M48 56H57C58 64 61 70 62 78L63 82.5H56.5L57 78C55 70 52 64 47 60Z'
const FAR_HIND = 'M66 54L77 55C76 62 73 66 72.5 72L71.5 78L72.5 82.5H66L66.8 78L67 70C66 64 65 60 64 57Z'
const BODY =
  'M30 31C36 24 44 25 50 31C60 34 72 33 84 32C90 32 92 38 91 44C90 50 88 54 87 58L88 66L86 78L87 82.5H80L81.2 78L82.5 68C81 62 78 58 76 57Q62 61 48 60C47 66 45 70 44.5 78L45.5 82.5H38.5L39.5 78L40 68C39.5 63 37 62 35 61Q30 60 28 54L27 46Z'
const EAR = 'M29 34Q35 29.5 40 31Q37.5 35.5 31 37.5Z'
const HEAD = 'M31 30Q26 27.5 21 30.5L10.5 44Q6.5 48 7.5 52Q9 55.5 13 55L18 54.5Q24 55.5 30 51L33 40Z'
const HORN = 'M29 31.5C21 31 14 25 13.4 15Q13.2 10.6 15.6 11.4C17 19.4 22 25.4 30 27.4Z'

export const BULL: Figure = {
  parts: [TAIL, FAR_FORE, FAR_HIND, BODY, EAR, HEAD, HORN],
  cuts: [
    // curls on the shoulder and along the hump
    curl(42, 39, 2.6),
    curl(49, 44, 2.6),
    curl(43, 49, 2.6),
    // the belly's fringe, the dewlap, the haunch
    'M40 58Q52 62.5 66 59.5M30 50Q31 56 35 59M80 40Q86 45 86 54',
    // the mouth
    'M9.5 52.4Q12 53.2 15 52.6',
  ].join(''),
  holes: 'M18 37.4Q20.6 35.8 23.2 37.4Q20.6 39.2 18 37.4ZM9.4 48.4Q10.8 47.4 12.2 48.4Q10.8 49.6 9.4 48.4Z',
}
