// Every charm's emblem, by id (the tables are split only to keep each file short).

import type { CharmId } from '@shared/run/types'
import { EMBLEMS_A } from './emblems-a'
import { EMBLEMS_B } from './emblems-b'
import { EMBLEMS_C } from './emblems-c'
import { EMBLEMS_D } from './emblems-d'
import { RADIAL } from './radial'

export const EMBLEMS: Readonly<Record<CharmId, readonly string[]>> = { ...EMBLEMS_A, ...EMBLEMS_B, ...EMBLEMS_C, ...EMBLEMS_D, ...RADIAL }
