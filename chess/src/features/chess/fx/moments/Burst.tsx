import { m } from 'framer-motion'

const RAYS = Array.from({ length: 10 }, (_, i) => (i * 360) / 10)

/** Brass sparks thrown off a square: a pawn crowned, a piece taken hard. */
export function Burst({ x, y, size, color = '#f2cd7a' }: { x: number; y: number; size: number; color?: string }) {
  return (
    <div className="absolute" style={{ left: x + size / 2, top: y + size / 2 }}>
      {RAYS.map((deg) => (
        <m.span
          key={deg}
          className="absolute -ms-1 -mt-1 size-2 rounded-full"
          style={{ backgroundColor: color, rotate: deg }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: Math.cos((deg * Math.PI) / 180) * size * 0.9, y: Math.sin((deg * Math.PI) / 180) * size * 0.9, opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      ))}
      <m.span
        className="absolute rounded-full border-3"
        style={{ borderColor: color, width: size, height: size, left: -size / 2, top: -size / 2 }}
        initial={{ scale: 0.3, opacity: 0.9 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      />
    </div>
  )
}
