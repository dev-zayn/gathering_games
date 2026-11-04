// Small Arabic joins that plain string gluing gets wrong: ل and ب on a name that
// starts with «ال», or on a name that isn't in Arabic letters. Pure.

const isArabic = (s: string) => /^[؀-ۿ]/.test(s)

/** «لعلي», «للگراج», «لـZayn». */
export function li(name: string): string {
  if (name.startsWith('ال')) return `لل${name.slice(2)}`
  return isArabic(name) ? `ل${name}` : `لـ${name}`
}

/** «بسوگ الغزل», «بالگراج», «بـZayn». */
export function bi(name: string): string {
  return isArabic(name) ? `ب${name}` : `بـ${name}`
}
