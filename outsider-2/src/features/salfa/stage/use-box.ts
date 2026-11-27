import { useLayoutEffect, useRef, useState } from 'react'

/** An element's size, kept up to date as the screen turns or the dock grows. */
export function useBox<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [box, setBox] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    // The observer reports the first size too, on its first pass.
    const watch = new ResizeObserver(() => {
      setBox({ w: el.clientWidth, h: el.clientHeight })
    })
    watch.observe(el)
    return () => {
      watch.disconnect()
    }
  }, [])
  return { ref, ...box }
}
