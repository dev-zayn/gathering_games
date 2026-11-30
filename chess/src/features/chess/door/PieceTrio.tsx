import { PieceArt } from '../art/pieces'

/** A king, a queen and a knight huddled together: a table of friends, for the key that makes one. */
export function PieceTrio() {
  return (
    <span dir="ltr" className="relative block h-24 w-28">
      <PieceArt type="n" color="b" className="absolute bottom-2 left-0 size-14 -rotate-6" />
      <PieceArt type="q" color="w" className="absolute right-0 bottom-2 size-14 rotate-6" />
      <PieceArt type="k" color="w" className="absolute inset-x-0 bottom-0 mx-auto size-19" />
    </span>
  )
}
