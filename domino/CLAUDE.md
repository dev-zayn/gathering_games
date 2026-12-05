# CLAUDE.md

الدومينو · Dominoes (`arcade.domino`, folder `domino/`): classic double-six dominoes as
its own mini app in گعدة. Two to four players (four may play as two teams), each on their
own phone in a room with the computer in the free seats, or on one phone (against the
computer at سهل، متوسط، صعب, or friends passing it round). Draw or block, to 50, 100 or
150 points or one round. The room is گعدة's; the host's phone runs the game. React 19 +
Vite 8 + Tailwind v4 + shadcn, framer `m.*`. Arabic, RTL, mobile-only, portrait,
**neutral Arabic**. Its look is a courtyard at night: ivory tiles on a dark terrazzo
table under a string of bulbs, in our own art. See `README.md`, **`RULES.md` for every
rule**, and **`DESIGN.md` for the look, the layers and the rules of the code**.

It is a project of its own: nothing here imports from another game, the platform
(`../../gathering`) or the app (`../../gathering_app`). The kit (`lib/gathering/`,
`lib/realtime/`, the room's screens, the engine contract, `fx/`'s director) is a copy
from لودو's (itself from معركة الأساطيل's): the Table counts `extraSeats(options)` (the
computer, and the friends passing one phone) toward the seats, and the director paces to
the host's `busyUntil`. A kit fix lands in each game that has it. It replaced a plain
HTML/JS domino (version 1) on 2026-12-05; the id, the folder and the URL stayed.

Anything that waits for the theatre asks `useBusy(view)`, never the director's flag alone.
**Hands are secret**: a view carries its own phone's hands only, and `engine/games/domino/view.ts`
takes the others' tiles out of the deal and draw events of each phone's log; the tests
check no hand leaks.

## Checks

`bun run build`, `bun run lint` and `bun run test` must all be clean. Never `npm`. The
tests cover every rule (the deal, who opens, what fits, draws and knocks, blocks, the
score with and without teams), the chain's layout over a thousand random rounds (no
overlap, matching joints, nothing laid ever moves), whole matches driven through the
engine the way the host's table does with every event replayed over `shared/shown.ts`
(no foreign hand in any view or log, the clock and phones gone), and the computer's
levels against each other over hundreds of seeded matches (medium beats easy, hard beats
medium). **A change to `RULES.md` lands in `shared/domino` and its tests in the same
change.** Never start a statement with a call to a function named `declare`.

## How it fits

- `shared/domino/`: the rules and the computer, pure: `types.ts`, `rules.ts` (the set,
  `handSize`, `openerOf`, `place`, `playsOf`, `blocked`, `scoreRound`), `layout.ts`
  (`chainSpots`, `nextSpot`, `boxOf`: where every tile lies, the snake and its corners),
  `ai.ts` (`botPlay` at three levels, from what a player at the table may know), `words.ts`.
- `shared/`: the contract. `protocol.ts` (options, `DominoEvent`, `DominoView`),
  `timing.ts` (each event's theatre: the engine waits for it, the director plays to it),
  `shown.ts` (the table as a phone is showing it, moved one event at a time).
- `engine/games/domino/`: `rules` (the state, `say`, `arm`), `moves` (the deal, a turn
  with its draws and knock, a tile laid, the round's end, ready, the match's end), `view`
  (each phone's view: its hands, its redacted log, what it may do), `index` (options,
  seats, the computer's tiles and the clock in `wake`).
- `src/features/domino/`: `DominoRoom` (the root), `board/` (the table, its camera, a
  laid tile, the ghosts), `hand/` (the hand, the curtain passed round), `play/` (the bar,
  the plates, this seat's bar, the status line), `fx/` (the director, a script per event,
  the pick, landing and handover stores, banners and words), `end/` (a round's slate, the
  match's end), `sheets/` (more, rules, the slate), `lobby/`, `door/`, `art/` (a loop
  runs only under class `live`), `lib/`.
- `lib/sound.ts`: the game's own Web Audio (the tiles shuffled, a tile set down, a draw,
  a knock, chalk on the slate, the turn's bell, a tune at the end).

## Serving

`dist/` is the game. The fixtures serve `../` and answer `/domino/` from `dist/`, so build
before opening it in the app. In the platform Makefile's `ARCADE`. Production:
https://games.ga3da.fun/domino/, the folder sent alone
(`../../gathering/deploy/hetzner/README.md`, "One game alone"). It hides the bar in play.
