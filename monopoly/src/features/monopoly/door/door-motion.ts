import type { Variants } from 'framer-motion'

// The front door's entrance, played as the title deed peels off it: the logo
// slams down like the stamp, the ribbon unrolls, and the rest rises in, one
// after another. Children take `in`/`out` from the door's root.

export const STAGGER: Variants = {
  out: {},
  in: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

export const RISE: Variants = {
  out: { opacity: 0, y: 48, scale: 0.92 },
  in: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 26 } },
}

export const SLAM: Variants = {
  out: { opacity: 0, scale: 1.7, rotate: -14 },
  in: { opacity: 1, scale: 1, rotate: -3, transition: { type: 'spring', stiffness: 520, damping: 19 } },
}

export const UNROLL: Variants = {
  out: { opacity: 0, scaleX: 0 },
  in: { opacity: 1, scaleX: 1, transition: { delay: 0.2, type: 'spring', stiffness: 380, damping: 24 } },
}
