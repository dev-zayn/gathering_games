// Standard algebraic notation: writing it for a move, and reading what a
// person (or another program) typed back into a move. Reading is tolerant:
// missing or extra +/#, "0-0" for "O-O", "e8Q" for "e8=Q", a redundant
// "Ngf3"; it refuses only what is ambiguous or impossible.

import {
  FLAG_CASTLE,
  PAWN,
  TYPE_LETTERS,
  mCaptured,
  mFlag,
  mFrom,
  mPiece,
  mPromo,
  mTo,
  to64,
  to88,
} from './core/consts'
import { parseSquare, squareName } from './squares'

const FILES = 'abcdefgh'

/** The SAN of inner move `m` among `legal` (all legal moves of the position), with +/# from the caller. */
export function sanOf(m: number, legal: readonly number[], check: boolean, mate: boolean): string {
  const from = mFrom(m)
  const to = mTo(m)
  const piece = mPiece(m)
  const type = piece & 7
  const suffix = mate ? '#' : check ? '+' : ''
  if (mFlag(m) === FLAG_CASTLE) return `${(to & 7) === 6 ? 'O-O' : 'O-O-O'}${suffix}`

  const dest = squareName(to64(to))
  const capture = mCaptured(m) !== 0
  if (type === PAWN) {
    const promo = mPromo(m)
    const head = capture ? `${FILES.charAt(from & 7)}x${dest}` : dest
    return `${head}${promo !== 0 ? `=${TYPE_LETTERS.charAt(promo).toUpperCase()}` : ''}${suffix}`
  }

  // Disambiguate by file if that is enough, else by rank, else by both.
  let rivals = false
  let sameFile = false
  let sameRank = false
  for (const o of legal) {
    if (mPiece(o) !== piece || mTo(o) !== to || mFrom(o) === from) continue
    rivals = true
    if ((mFrom(o) & 7) === (from & 7)) sameFile = true
    if (mFrom(o) >> 4 === from >> 4) sameRank = true
  }
  let which = ''
  if (rivals) {
    const file = FILES.charAt(from & 7)
    const rank = String((from >> 4) + 1)
    which = !sameFile ? file : !sameRank ? rank : `${file}${rank}`
  }
  return `${TYPE_LETTERS.charAt(type).toUpperCase()}${which}${capture ? 'x' : ''}${dest}${suffix}`
}

const SAN_RE = /^([NBRQK])?([a-h])?([1-8])?[x:]?([a-h][1-8])(?:=?([NBRQnbrq]))?$/
const UCI_RE = /^([a-h][1-8])([a-h][1-8])([qrbnQRBN])?$/

/** The inner move a UCI or SAN string names among `legal`, or null (unknown or ambiguous). */
export function matchMove(legal: readonly number[], text: string): number | null {
  const t = text.trim()
  const uci = UCI_RE.exec(t)
  if (uci) {
    const from = parseSquare(uci[1] ?? '')
    const to = parseSquare(uci[2] ?? '')
    const promo = uci[3] ? TYPE_LETTERS.indexOf(uci[3].toLowerCase()) : 0
    if (from === null || to === null) return null
    return legal.find((m) => mFrom(m) === to88(from) && mTo(m) === to88(to) && mPromo(m) === promo) ?? null
  }

  const s = t.replace(/[+#!?]+$/, '')
  if (/^(O-O-O|0-0-0)$/.test(s) || /^(O-O|0-0)$/.test(s)) {
    const file = s.length > 3 ? 2 : 6
    return legal.find((m) => mFlag(m) === FLAG_CASTLE && (mTo(m) & 7) === file) ?? null
  }

  const r = SAN_RE.exec(s)
  if (!r) return null
  const type = r[1] ? TYPE_LETTERS.indexOf(r[1].toLowerCase()) : PAWN
  const fromFile = r[2] ? FILES.indexOf(r[2]) : -1
  const fromRank = r[3] ? Number(r[3]) - 1 : -1
  const dest = parseSquare(r[4] ?? '')
  const promo = r[5] ? TYPE_LETTERS.indexOf(r[5].toLowerCase()) : 0
  if (dest === null) return null
  const to = to88(dest)
  const found = legal.filter(
    (m) =>
      (mPiece(m) & 7) === type &&
      mTo(m) === to &&
      mFlag(m) !== FLAG_CASTLE &&
      mPromo(m) === promo &&
      (fromFile < 0 || (mFrom(m) & 7) === fromFile) &&
      (fromRank < 0 || mFrom(m) >> 4 === fromRank) &&
      // "d5" is never a pawn capture: a pawn that takes names its file.
      (type !== PAWN || fromFile >= 0 || mCaptured(m) === 0),
  )
  return found.length === 1 ? (found[0] ?? null) : null
}
