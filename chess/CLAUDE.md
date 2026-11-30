# CLAUDE.md

كش ملك · Chess (`arcade.chess`, folder `chess/`): chess by the rules (FIDE's laws of play:
castling, en passant, promotion, check and mate, stalemate, threefold repetition, the
fifty-move rule, insufficient material) as its own mini app in گعدة: two players each on
their own phone in a room, one player against the computer (three levels: أبو جاسم,
الأستاذ, الصولي), or two people passing one phone. The room is گعدة's; the host's phone
runs the game. React 19 + Vite 8 + Tailwind v4 + shadcn, framer `m.*`. Arabic, RTL,
mobile-only, portrait. See `README.md`, and **`DESIGN.md` for the look, the layers and the
rules of the code**.

It is a project of its own: nothing here imports from another game, the platform
(`../../gathering`) or the app (`../../gathering_app`). The kit it shares with the arcade
(`lib/gathering/`, `lib/realtime/`, the room's screens' logic, the engine contract, the
director and its stores) is a copy cut to what this game uses, from طابو's. A kit fix
lands in each game that has it. This copy's differences: the Table counts
`extraSeats(options)` (the computer, or the shared phone's second player) toward the two
seats; `connection.ts` plays a game on this phone alone (`playSolo`, `resumeSolo`,
`leaveSolo`, `hasSoloSave`, `Snapshot.solo`) with the same Table over nobody, and does not
ring the turn alert on arrival: `TurnAlert` rings it once the theatre has played the move.

Anything that waits for the theatre asks `useBusy(view)`, never the director's flag alone: a
view reaches the screen one render before the director is handed its lines.

## Checks

`bun run build` (`tsc -b`, then `vite build` into `dist/`), `bun run lint` and
`bun run test` must all be clean. Never `npm`. `test/chess-perft.test.ts` checks the move
generator against the standard perft counts (start, Kiwipete, positions 3 to 5): **any
change to `shared/chess/core` must keep them**. `test/game.test.ts` drives the engine the way
the host's table does and replays every step's events over `shared/shown.ts`: **an event
missing from the log is a bug**. Never start a statement with a call to a function named
`declare`.

## How it fits

- `shared/chess/`: the rules and the computer, pure and dependency-free. The public API
  (`index.ts`) works on a plain JSON-safe `Position` (`parseFen`, `toFen`, `legalMoves`,
  `play`, `findMove`, `status`, `repetitionKey`, `hasMatingMaterial`, `material`); `core/` is
  the fast 0x88 board the search and the move generator share (make/unmake, Zobrist,
  incremental PeSTO sums); `ai/` the search (iterative deepening alpha-beta, quiescence,
  a transposition table, null move, LMR) and `botMove(position, { level, rand, history })`.
  The search is synchronous and time-boxed (hard ≈ 1.2 s, medium ≈ 0.5 s, easy a few ms):
  it runs on the host's page in `wake`, after the screens have shown the move before it.
- `shared/`: the contract. `protocol.ts` (options, clocks, `ChessEvent`, `ChessView`,
  `Can`), `timing.ts` (how long each event's theatre takes: the engine waits for it,
  the director plays to it), `shown.ts` (the board as a phone is showing it, pieces keeping
  their ids from square to square, moved one event at a time), `data/bots.ts`.
- `engine/games/chess/`: `rules` (the state, `say`, `end`), `clock` (a side's clock counts
  from `busyUntil`, not before both have moved), `moves` (move, offer, answer, undo, claim),
  `view`, `index`. Pure, cloned per move, survives JSON (the host's page saves it).
- `src/features/chess/`: `ChessRoom` (the root: plates, strip, board, dock), `board/` (the
  squares, the marks, the pieces gliding by id, the hand's taps and drags, the promotion
  tray; `optimistic.ts`: this phone's own move is on its board the instant it is let go,
  and the director does not play it twice), `fx/` (the director plays `view.log` event by
  event into `shownStore`; `scripts/` one per event, `moments/` what they show), `hud/`
  (plates, clocks, the move strip, the dock, the draw strip), `sheets/` (moves, rules,
  more), `lobby/` (the room's set-up, `setup-store` for every set-up), `door/` (the front
  door: the brass title, the showcase board playing famous mates, the set-up sheets), `end/`,
  `art/` (the pieces and the props; a loop runs only under class `live`).
- `lib/sound.ts`: the game's own Web Audio (wood knocks, the check bell, the clock, the oud).

A view stays under the relay's 16 KiB frame (a test keeps it under 12 KiB at 300 plies).
Players are ids; the computer's seat is `bot:1`, the shared phone's second player
`local:2`, and only humans reach `scores` (a win 2, a draw 1 each, a loss 0). A phone gone a
minute lets the other claim the game (`claim`); its clock runs meanwhile.

## Serving

`dist/` is the game. The fixtures serve `../` and answer `/chess/` from `dist/`, so build
before opening it in the app. In the platform Makefile's `ARCADE`. Production:
https://games.ga3da.fun/chess/, the folder sent alone
(`../../gathering/deploy/hetzner/README.md`, "One game alone"); to update it, build, check,
and send the folder again. It hides the bar in play (app build 6 or later on Android).
