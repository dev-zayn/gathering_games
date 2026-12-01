// The card back's glazed brick: courses every 7 units, joints staggered, inside the gilt line.
import { n } from '../geom'

const TOP = 5.2
const BOTTOM = 134.8
const LEFT = 5.2
const RIGHT = 94.8
const COURSE = 7

const courses: string[] = []
const lit: string[] = []
const joints: string[] = []
for (let i = 0, y = TOP + COURSE; y < BOTTOM; i++, y += COURSE) {
  courses.push(`M${n(LEFT)} ${n(y)}H${n(RIGHT)}`)
  lit.push(`M${n(LEFT)} ${n(y + 1)}H${n(RIGHT)}`)
  const offset = i % 2 === 0 ? 7 : 14
  for (let x = LEFT + offset; x < RIGHT; x += 14) joints.push(`M${n(x)} ${n(y)}V${n(y + COURSE)}`)
}

export const BRICK_COURSES = courses.join('')
export const BRICK_LIT = lit.join('')
export const BRICK_JOINTS = joints.join('')
