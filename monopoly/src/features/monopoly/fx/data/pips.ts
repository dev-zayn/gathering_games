/** Which of a face's nine cells has a pip (read row by row), for each value. */
export const PIPS: Readonly<Record<number, readonly boolean[]>> = Object.fromEntries(
  (
    [
      [1, [4]],
      [2, [2, 6]],
      [3, [2, 4, 6]],
      [4, [0, 2, 6, 8]],
      [5, [0, 2, 4, 6, 8]],
      [6, [0, 2, 3, 5, 6, 8]],
    ] as const
  ).map(([value, cells]) => [value, Array.from({ length: 9 }, (_, i) => (cells as readonly number[]).includes(i))]),
)
