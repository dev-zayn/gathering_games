# CLAUDE.md

لودو · Ludo (`arcade.ludo`, folder `ludo/`): the classic race game as its own mini app in
گعدة. Two to four players, one colour each (red, green, yellow, blue), each on their own
phone in a room with the computer in the free seats, or on one phone (against the
computer at سهل، متوسط، صعب, or friends passing it round). The room is گعدة's; the host's
phone runs the game. React 19 + Vite 8 + Tailwind v4 + shadcn, framer `m.*`. Arabic, RTL,
mobile-only, portrait, **neutral Arabic**. Its look is the classic printed board on a
walnut games table, in our own art (no other Ludo app's board, pawns, art or name). See
`README.md`, **`RULES.md` for every rule**, and **`DESIGN.md` for the look, the layers
and the rules of the code**.

It is a project of its own: nothing here imports from another game, the platform
(`../../gathering`) or the app (`../../gathering_app`). The kit (`lib/gathering/`,
`lib/realtime/`, the room's screens, the engine contract, `fx/`'s director) is a copy
from معركة الأساطيل's: the Table counts `extraSeats(options)` (the computer, and the
friends passing one phone) toward the seats, and the director paces to the host's
`busyUntil`. A kit fix lands in each game that has it.

Anything that waits for the theatre asks `useBusy(view)`, never the director's flag alone.

## Checks

`bun run build`, `bun run lint` and `bun run test` must all be clean. Never `npm`. The
tests cover the board's geometry, every rule (out on a six, exact home, captures and safe
squares, blocks, three sixes, the bonuses), whole games driven through the engine the way
the host's table does with every event replayed over `shared/shown.ts`, the clock and
phones gone, and the computer's levels against each other over hundreds of seeded games
(medium beats easy, hard beats medium). **A change to `RULES.md` lands in `shared/ludo`
and its tests in the same change.** Never start a statement with a call to a function
named `declare`.

## How it fits

- `shared/ludo/`: the rules and the computer, pure: the board (`board.ts`: the 52-square
  track, starts, stars, home columns, yards, `turn` for a phone's view, `coloursFor`),
  `rules.ts` (`moveOf`, `legalMoves`, `distinctMoves`, `applyMove`, `earnsRoll`), `ai.ts`
  (`botMove` at three levels), `words.ts`.
- `shared/`: the contract. `protocol.ts` (options, `LudoEvent`, `LudoView`), `timing.ts`
  (each event's theatre: the engine waits for it, the director plays to it), `shown.ts`
  (the board as a phone is showing it, moved one event at a time).
- `engine/games/ludo/`: `rules` (the state, `say`, `arm`), `moves` (roll, move, the turn
  passing, leaving, the end), `view` (each phone's view: its seats, what it may do),
  `index` (options, seats and colours, the computer's steps and the clock in `wake`).
- `src/features/ludo/`: `LudoRoom` (the root), `board/` (the printed board, the pawns,
  where a move lands), `play/` (the seat plates, their dice and clock, the roll bar),
  `fx/` (the director, a script per event, the die's tumble, banners and words), `end/`,
  `sheets/`, `lobby/`, `door/`, `art/` (a loop runs only under class `live`), `lib/`.
- `lib/sound.ts`: the game's own Web Audio (the die's rattle, a hop, a pawn out, a
  capture, a pawn home, a six, the turn's bell, a tune at the end).

## Serving

`dist/` is the game. The fixtures serve `../` and answer `/ludo/` from `dist/`, so build
before opening it in the app. In the platform Makefile's `ARCADE`. Production:
https://games.ga3da.fun/ludo/, the folder sent alone
(`../../gathering/deploy/hetzner/README.md`, "One game alone"). It hides the bar in play.
