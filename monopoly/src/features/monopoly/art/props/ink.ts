/** Every prop's outline: the sign painter's dark brown, round joins and caps. */
export const INK = {
  stroke: '#2a1c10',
  strokeWidth: 2.5,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
} as const

/** A template for path data, transforms and keys, where the holes are numbers. */
export const str = (parts: TemplateStringsArray, ...values: readonly (number | string)[]) =>
  String.raw({ raw: parts }, ...values)
