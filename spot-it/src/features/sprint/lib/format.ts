// ضد الساعة's numbers and counts in words.

/** A time as the screens show it: seconds with one decimal, cut as a stopwatch cuts, not rounded (12 345 ms → «12.3»). */
export const seconds = (ms: number): string => (Math.floor(Math.max(0, ms) / 100) / 10).toFixed(1)

/** The run's wrong taps, counted the Arabic way. */
export function missesLine(n: number): string {
  if (n <= 0) return 'بلا ولا غلطة 👌'
  if (n === 1) return 'غلطة وحدة ❄️'
  if (n === 2) return 'غلطتين ❄️'
  return n <= 10 ? `${String(n)} غلطات ❄️` : `${String(n)} غلطة ❄️`
}

/** The page back to its top: the window on a phone, the shell's <main> on a wide screen (AppShell). */
export function scrollToTop(): void {
  window.scrollTo(0, 0)
  document.querySelector('[data-scroll-area]')?.scrollTo(0, 0)
}
