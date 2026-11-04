import { CardSvg, type CardArtProps } from './CardSvg'

/** The house wants fixing: a ceiling coming in, a bucket doing its best, a hammer standing by. */
export function ArtRepair(props: CardArtProps) {
  return (
    <CardSvg {...props}>
      {/* The ceiling, stained and cracked. */}
      <path d="M5 8c0-2 2-3 4-3h82c2 0 4 1 4 3v20c-6 3-9-1-14 1s-8 5-13 3-7-5-13-3-9 4-15 2-8-4-13-2-8 2-22-1Z" fill="#efe0bd" />
      <ellipse cx="60" cy="16" rx="20" ry="7" fill="#c9b48b" stroke="none" />
      <path d="M50 6l-3 7 6 3-5 6 3 7" strokeWidth="2" />
      <path d="M12 12h14M18 20h10M78 10h8" stroke="#c4ab84" strokeWidth="1.6" />
      {/* The drip. */}
      <path className="ca-repair-drop" d="M51 32c-3 5-5 8-3 11s7 2 7-2-2-6-4-9Z" fill="#59c3e8" strokeWidth="1.8" />
      <path className="ca-repair-drop ca-repair-drop-b" d="M51 32c-3 5-5 8-3 11s7 2 7-2-2-6-4-9Z" fill="#59c3e8" strokeWidth="1.8" />
      {/* The floor and the bucket. */}
      <path d="M4 92h92" strokeWidth="3" />
      <path d="M33 60h36l-4 32H37Z" fill="#8db1c8" />
      <path d="M51 60h18l-4 32H51Z" fill="#6c90a8" stroke="none" />
      <path d="M33 60h36l-4 32H37Z" />
      <ellipse cx="51" cy="60" rx="18" ry="4.5" fill="#59c3e8" />
      <path className="ca-repair-ripple" d="M43 60c4 2 12 2 16 0" stroke="#e9fbff" strokeWidth="1.6" />
      <path d="M33 60c0-16 36-16 36 0" strokeWidth="1.8" opacity="0.5" />
      {/* The hammer, resting and useless. */}
      <g transform="rotate(38 18 74)">
        <path d="M14 56h7v32h-7Z" fill="#c98a4b" />
        <path d="M6 48h24l1 11H5Z" fill="#6c7a88" />
        <path d="M30 49c4-1 6 1 7 6h-6Z" fill="#6c7a88" />
      </g>
      {/* Nails. */}
      <path d="M78 88 84 84M78 84l1 4M88 90l5-3" strokeWidth="2" />
    </CardSvg>
  )
}
