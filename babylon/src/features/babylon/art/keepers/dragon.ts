import type { Figure } from '../tones'
import { scales } from './marks'

// The mušḫuššu, Marduk's dragon from the Ishtar Gate: a horned snake's head on a tall
// neck, a forked tongue, a scaled body, a lion's fore-legs, an eagle's hind-legs, the
// tail raised with a scorpion's sting. Walking left; the keeper's square, feet on y = 84.

const TAIL =
  'M78 43C86 38 92 31 93 23C93.8 16 90.5 11 85.5 10.4Q80.6 10.2 80 14.6L78.6 19L82.6 16.4Q85.8 15.2 87.2 17.4C88.2 22 86 29 80 35C78 37 76 39 72 41Z'
const FAR_FORE = 'M50 54L58 55C60 62 62 70 63 78Q64 82.5 60 82.5H53Q51 82.5 52 80Q54 79 56 78C54 70 52 64 48 58Z'
const FAR_HIND =
  'M66 52L76 54C75 60 72 64 71.5 68L71 75L75.4 78Q77.8 80 77.2 82.2Q76.2 80.4 72 80.2L70 81.4L62.4 82.4Q60 82.8 59.2 80.6Q60.6 81.4 62.8 80.2L65.8 78.6L67 75V66C66 62 64 58 63 56Z'
const BODY =
  'M33 23L39.5 24.4L35.8 28.6L42.5 30.4L38.4 34.2L45 36.4L41.4 39.6L46.5 43C58 46 70 44 80 42C86 42 88 47 86 53C86 58 85 62 84.5 66V75L89.6 78.4Q92 80.4 91.4 82.6Q90.4 80.8 86 80.6L84 81.6L76 82.6Q73.6 83 72.8 80.8Q74.2 81.6 76.4 80.4L79.4 78.8L80.6 75V67C78 63 74 61 70 60Q58 61.5 47 59.5C46 66 45 72 44 78Q44 82.5 40 82.5H33Q30.5 82.5 31.5 80Q33 79 36 78.5L37 70C37 63 37 57 38 53C34 46 28 40 27 32L24.5 28.5Z'
const HORN = 'M23 16.6L33.4 4.6Q36 1.8 38.6 3.4Q40 5.4 38 7.4Q37.2 5.6 35.6 6.8L28.4 17.6Z'
const TONGUE = 'M15 25L6.6 23.8L9 26L6.2 28.6L15 26.8Z'
const HEAD = 'M35 23Q32 15.6 24 16L13 18.6Q9.4 19.6 10 22L21.4 23.4L12.4 27.4Q10.6 29.6 13.4 30L25 30Q33 30 35 23Z'

export const DRAGON: Figure = {
  parts: [TAIL, FAR_FORE, FAR_HIND, BODY, HORN, TONGUE, HEAD],
  cuts: [
    scales(47, 83, [46.6, 50.8, 55], 5),
    scales(28.5, 37.5, [37], 4.5),
    scales(31, 41.5, [41.5], 4.5),
    scales(34, 43, [46], 4.5),
    // the eagle's shank, ringed; the mouth
    'M81 68.5H84M81 71.5H84M67.6 68.5H71M67.6 71.5H71M21.4 23.4L29 25.4M16 18.4Q20 17.4 23.6 18',
  ].join(''),
  holes: 'M23 20.4Q25.4 18.8 27.8 20.4Q25.4 22 23 20.4ZM11.4 20.4Q12.6 19.6 13.8 20.4Q12.6 21.2 11.4 20.4Z',
}
