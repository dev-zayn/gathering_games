// The chess rules and the computer player: pure functions over plain data.
// No DOM, no Node, no dependencies; safe in the host's page and in bun tests.

export type { Move, Piece, PieceType, Position, Promotion, Side, Square, Status } from './types'
export { START_FEN, parseFen, toFen } from './fen'
export { parseSquare, squareName } from './squares'
export { findMove, legalMoves, movesFrom, play } from './moves'
export {
  attacked,
  capturedPieces,
  hasMatingMaterial,
  inCheck,
  material,
  perft,
  repetitionKey,
  status,
} from './status'
export type { BestMove, Level, Think } from './ai/bot'
export { bestMove, botMove } from './ai/bot'
