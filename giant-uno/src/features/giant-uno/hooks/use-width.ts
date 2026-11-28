import { useLayoutEffect, useState, type RefObject } from 'react'

/** An element's width in px, kept up to date as the phone turns or the page resizes. */
export function useWidth(ref: RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    setWidth(el.clientWidth)
    const seen = new ResizeObserver(() => {
      setWidth(el.clientWidth)
    })
    seen.observe(el)
    return () => {
      seen.disconnect()
    }
  }, [ref])
  return width
}
