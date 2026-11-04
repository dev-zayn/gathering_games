/** A date palm with its crown at the local origin and its foot `height` below it; place it with `transform`. */
export function Palm({ transform, height = 36, weight = 2.2, crown }: { transform: string; height?: number; weight?: number; crown?: string }) {
  const foot = String(height)
  return (
    <g transform={transform} stroke="#2a1c10" strokeWidth={weight} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-2.6 0 C-3 ${String(height * 0.5)} -5 ${String(height * 0.8)} -6 ${foot} L5 ${foot} C4 ${String(height * 0.8)} 3 ${String(height * 0.5)} 2.6 0Z`} fill="#9a6a3c" />
      <g className={crown}>
        <path d="M0 0 C-9 -2 -18 2 -22 13 C-15 7 -8 4 0 2Z" fill="#2f7d32" />
        <path d="M0 0 C9 -2 18 2 22 13 C15 7 8 4 0 2Z" fill="#2f7d32" />
        <path d="M0 0 C-7 -10 -18 -11 -26 -3 C-17 -5 -8 -4 0 1Z" fill="#46a03c" />
        <path d="M0 0 C7 -10 18 -11 26 -3 C17 -5 8 -4 0 1Z" fill="#46a03c" />
        <path d="M0 0 C-3 -10 -10 -17 -19 -17 C-13 -12 -7 -6 0 1Z" fill="#6cc04a" />
        <path d="M0 0 C3 -10 10 -17 19 -17 C13 -12 7 -6 0 1Z" fill="#6cc04a" />
        <path d="M0 1 C-3 -7 -3 -14 0 -20 C3 -14 3 -7 0 1Z" fill="#85d060" />
      </g>
      <circle cx="-3.4" cy="4" r="2.5" fill="#d9791f" strokeWidth={weight * 0.6} />
      <circle cx="3.4" cy="4" r="2.5" fill="#d9791f" strokeWidth={weight * 0.6} />
    </g>
  )
}
