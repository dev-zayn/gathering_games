// How tall this phone's decision (the roll key, the jail keys…) floats over the
// dock, as a CSS variable on the page: the rent key, fixed over every sheet,
// stands on top of it instead of covering it.

const LIFT = '--dock-lift'

/** A ref callback for the decision's wrapper: keeps `--dock-lift` at its height while it is up. */
export function trackDockLift(el: HTMLElement | null): (() => void) | undefined {
  if (!el) return undefined
  const root = document.documentElement.style
  const write = () => {
    root.setProperty(LIFT, `${String(Math.round(el.offsetHeight))}px`)
  }
  write()
  const watch = new ResizeObserver(write)
  watch.observe(el)
  return () => {
    watch.disconnect()
    root.setProperty(LIFT, '0px')
  }
}
