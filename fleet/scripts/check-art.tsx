// Draws every picture once and checks its markup: `bun scripts/check-art.tsx`
// prints `BAD <name>` for any drawing with NaN, undefined or Infinity in it
// (a path built from a missing number), then how many it checked.
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { UNIT_IDS, type Weapon } from '../shared/fleet/types'
import { Explosion, Missile, RadarSweep, Smoke, Splash } from '../src/features/fleet/art/fx'
import { AimMark, HitMark, MissMark, ScanMark, SunkMark } from '../src/features/fleet/art/marks'
import { OfficerArt } from '../src/features/fleet/art/officers'
import { Emblem, Medal, Radar, Warning } from '../src/features/fleet/art/props'
import { UnitArt, type UnitTone } from '../src/features/fleet/art/units'
import { WeaponIcon } from '../src/features/fleet/art/weapons'

const TONES: readonly UnitTone[] = ['friend', 'foe', 'wreck']
const WEAPONS: readonly Weapon[] = ['shot', 'salvo', 'raid', 'blast', 'scan']
const drawings: [string, ReactElement][] = []

for (const unit of UNIT_IDS) for (const tone of TONES) drawings.push([`unit ${unit} ${tone}`, <UnitArt unit={unit} tone={tone} />])
drawings.push(['mark hit', <HitMark />], ['mark miss', <MissMark />], ['mark scan', <ScanMark />], ['mark sunk', <SunkMark />], ['mark aim', <AimMark />])
drawings.push(['fx explosion', <Explosion />], ['fx splash', <Splash />], ['fx smoke', <Smoke />], ['fx radar sweep', <RadarSweep />], ['fx missile', <Missile />])
for (const weapon of WEAPONS) drawings.push([`weapon ${weapon}`, <WeaponIcon weapon={weapon} />])
for (const level of ['easy', 'medium', 'hard'] as const) drawings.push([`officer ${level}`, <OfficerArt level={level} />])
drawings.push(['emblem', <Emblem />], ['medal', <Medal />], ['radar', <Radar />], ['warning', <Warning />], ['warning 3', <Warning count={3} />])

let bad = 0
for (const [name, el] of drawings) {
  const markup = renderToStaticMarkup(el)
  if (/NaN|undefined|Infinity/.test(markup)) {
    bad++
    console.log(`BAD ${name}`)
  }
}
console.log(`checked ${String(drawings.length)}${bad ? `, ${String(bad)} bad` : ''}`)
if (bad) process.exit(1)
