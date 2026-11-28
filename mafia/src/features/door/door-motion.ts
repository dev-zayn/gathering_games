import type { Variants } from 'framer-motion'

// The front door's entrance, played as the title lifts off it: the logo is
// slapped down like a sticker, the ribbon unrolls, and the rest rises in, one
// after another. Children take `in`/`out` from the door's root.

export const STAGGER: Variants = {
  out: {},
  in: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

export const RISE: Variants = {
  out: { opacity: 0, y: 48, scale: 0.92 },
  in: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 26 } },
}

export const SLAP: Variants = {
  out: { opacity: 0, scale: 1.6, rotate: -10 },
  in: { opacity: 1, scale: 1, rotate: -2, transition: { type: 'spring', stiffness: 520, damping: 17 } },
}

export const UNROLL: Variants = {
  out: { opacity: 0, scaleX: 0 },
  in: { opacity: 1, scaleX: 1, transition: { delay: 0.2, type: 'spring', stiffness: 380, damping: 24 } },
}
