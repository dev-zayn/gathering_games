# CLAUDE.md

طابو · Monopoly (`arcade.monopoly`, folder `monopoly/`): Monopoly by the box's rules
(https://officialgamerules.org/game-rules/monopoly/) on a board of Iraq's places, as
its own mini app in گعدة: 2–8 players each on their own phone, computer players in any
free seat, or one player alone against the computer. The room is گعدة's; the host's
phone runs the game. React 19 + Vite 8 + Tailwind v4 + shadcn, framer `m.*`. Arabic,
RTL, mobile-only, portrait. Never Hasbro's name, wording or art on a screen: the name
is طابو, the id says monopoly because the sibling folders are named after what they
play. See `README.md`, and **`DESIGN.md` for the look, the layers and the rules of the code**.

It is a project of its own: nothing here imports from another game, the platform
(`../../gathering`) or the app (`../../gathering_app`). The kit it shares with the
arcade (`lib/gathering/`, `lib/realtime/`, the room's screens' logic, the engine
contract) is a copy cut to what this game uses, from انقلاب's. A kit fix lands in each
game that has it. This copy's differences: the Table counts `options.bots` toward the
seats; `connection.ts` adds the game on this phone alone (`playSolo`, `resumeSolo`,
`leaveSolo`, `hasSoloSave`, `Snapshot.solo`): the same Table over nobody. And `connection.ts`
does not ring the turn alert on arrival: `TurnAlert` rings it once the theatre has played the
lines it came with (`useBusy(view)`), because its words name where the dice landed.

Anything that waits for the theatre asks `useBusy(view)`, never the director's flag alone: a
view reaches the screen one render before the director is handed its lines.

## Checks

`bun run build` (`tsc -b`, then `vite build` into `dist/`), `bun run lint` and
`bun run test` must all be clean. Never `npm`. `test/bots.test.ts` plays hundreds of
whole games between the computer brains with every invariant checked at every step,
`test/fuzz.test.ts` has random humans press every key `can` offers, and each helper
move replays its events through `shared/shown.ts`: **an event missing from the log is
a bug**. Never start a statement with a call to a function named `declare`.
In the real app: `E2E_TEST=monopoly scripts/room_e2e.sh` in `../../gathering_app`.

## How it fits

- `shared/`: the contract. `data/board.ts` (forty spaces; a space's index is the space
  on the wire, never reorder), `data/cards.ts` (the two decks, same), `data/tokens.ts`,
  `protocol.ts` (options, moves, `MonoEvent`, `MonopolyView`, `Can`), `timing.ts` (how
  long each event's theatre takes: the engine waits for it, the director plays to it;
  `paceOf` speeds up a computer's turn on both sides), `shown.ts` (the table as a phone
  is showing it, moved one event at a time).
- `engine/games/monopoly/`: `rules` (the state, `say`), `assets`, `money`, `land`,
  `flow` (`tidy`, the clocks, the computer's next move), `moves*`, `bust`, `bot`,
  `view`, `index`. Pure, cloned per move, survives JSON (the host's page saves it).
- `src/features/monopoly/`: `MonopolyRoom` (the root), `stage/` (the CSS 3D board: one
  camera transform, flat layers, billboards; `controls.ts` is its remote), `fx/` (the
  director plays `view.log` event by event into `shownStore`; `scripts/` one per event,
  `moments/` what they show), `hud/` (rail, dock, keys, auction, token pick, trade
  contract), `sheets/` (portfolio, deed, composer, log, more), `lobby/`, `door/` (the
  front door's title screen: the token on its pedestal, the menu keys, the solo set-up
  sheet; `room/components/FrontDoor` lays it out, and plays its entrance when
  `intro-store` says the title deed has begun to peel), `end/`,
  `docs/` (deed, cards, logo), `art/` (tokens, landmarks, props, card pictures; a
  loop runs only under class `live`, `art-once` for a burst).
- `lib/sound.ts`: the game's own Web Audio; `setSoundOn` is the switch in «أكثر».

A view stays under the relay's 16 KiB frame (a test keeps it under 12 KiB in real
games). Players are ids; computer seats are `bot:<n>`, and only humans reach `scores`.
A phone gone is played by the brain after 5 s; it never trades for an absent human.

## Performance: read this before adding anything to the board

Measured on Android (`stage/lib/quality.ts`, `E2E_TEST=monopoly`). The rules that came
out of it: **a CSS animation inside an SVG promotes its element to a layer even when
paused**, so `art.css` strips animations from anything not under `.live` (`.art-once`
for bursts): keep one or two things `.live` on a screen, never a row of them. **Layer
area is the budget**: past Chrome's tile memory, tiles are thrown away and repainted as
the camera moves, the frame rate falls by ten and blank squares show. The tiles' layer
is capped at 2500 device px across (1900 in lite), the middle and the table run below
one device pixel a unit, the focused space alone is sharp. A loop anywhere recomposites
the whole screen, so ambient loops are few, and a phone under about 28 fps for six
seconds drops to lite for good (`.tabu-lite`, `StorageKeys.lite`). Size a change with
the layers in DevTools, on Android, not on the Mac: on the Mac everything looks fine.

## Serving

`dist/` is the game. The fixtures serve `../` and answer `/monopoly/` from `dist/`, so
build before opening it in the app. In the platform Makefile's `ARCADE`. Local registry:
published. Production: published 2026-11-02 at https://games.ga3da.fun/monopoly/, the folder
sent alone (`../../gathering/deploy/hetzner/README.md`, "One game alone"); to update it, build,
check, and send the folder again. It hides the bar in play, so on Android it draws under the
status bar on app build 5 and older; build 6 (committed 2026-11-04) stops the frame under it.
