// CSS values from numbers (lint wants template strings fed strings).

export const px = (n: number): string => `${n.toFixed(1)}px`
export const deg = (n: number): string => `${n.toFixed(1)}deg`
export const num = (n: number): string => n.toFixed(3)

/** Centres an element at (x, y) on the overlay, turned and scaled round its middle. */
export const place = (x: number, y: number, rotate = 0, scale = 1): string =>
  `translate(${px(x)}, ${px(y)}) translate(-50%, -50%) rotate(${deg(rotate)}) scale(${num(scale)})`
