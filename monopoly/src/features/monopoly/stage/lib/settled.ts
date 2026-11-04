// The first paints of a board are the truth, not news. From a moment after the
// Stage mounts, whatever appears on the table plays its entrance.

let settled = false

export const isSettled = (): boolean => settled

export function markSettled(on: boolean): void {
  settled = on
}
