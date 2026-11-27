/** «مرة، مرتين، 3 مرات»: a count of times the Arabic way. */
export function times(n: number): string {
  if (n === 1) return 'مرة'
  if (n === 2) return 'مرتين'
  return n <= 10 ? `${String(n)} مرات` : `${String(n)} مرة`
}

/** «دور واحد، دورين، 3 أدوار». */
export function hands(n: number): string {
  if (n === 1) return 'دور واحد'
  if (n === 2) return 'دورين'
  return n <= 10 ? `${String(n)} أدوار` : `${String(n)} دور`
}
