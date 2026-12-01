import { floorName } from '@shared/run'

/** Trials passed, in words: the floor a run got to («بوابة شمش»), or Golden itself. */
export const reachWords = (reach: number, floors = 8): string => (reach >= floors * 3 ? 'القمة' : floorName(Math.floor(reach / 3) + 1))
