# CLAUDE.md

اليد الذهبية · The Golden Hand (`arcade.golden-hand`, folder `golden-hand/`): a poker-hand
run up the eight floors of a 1920s art deco card club, its own mini app in گعدة: one
player alone (eight floors, and on), or a race of 2 to 8 in a room on the same shuffle.
Its words are neutral Arabic, not the arcade's Iraqi. The room is گعدة's; the host's phone runs the
game. React 19 + Vite 8 + Tailwind v4 + shadcn, framer `m.*`. Arabic, RTL, mobile-only,
portrait. See `README.md`, **`RULES.md` for every rule and number**, and **`DESIGN.md`
for the look, the layers and the rules of the code**.

It is a project of its own: nothing here imports from another game, the platform
(`../../gathering`) or the app (`../../gathering_app`). The kit it shares with the arcade
(`lib/gathering/`, `lib/realtime/`, the room's screens' logic, the engine contract, the
director and its stores) is a copy cut to what this game uses, from كش ملك's (itself
from طابو's). A kit fix lands in each game that has it. This copy's differences: the
Table deals in every phone whose page is up (no extra seats); `connection.ts` plays a
run on this phone alone (`playSolo`, `resumeSolo`, `leaveSolo`, `hasSoloSave`,
`Snapshot.solo`) with the same Table over one player; an engine's `Score` may carry
its own `rank`; the bridge has `scores` (`scoresOf`), and the `?dev` stand-in has boards
(`dev-scores.ts`).

Anything that waits for the theatre asks `useBusy(view)`, never the director's flag alone: a
view reaches the screen one render before the director is handed its lines.

## Checks

`bun run build` (`tsc -b`, then `vite build` into `dist/`), `bun run lint` and
`bun run test` must all be clean. Never `npm`. The rules' tests check every hand, the
count beat by beat, every charm, dealer and trick, determinism (the same seed and moves
make the same run) and that `act` never touches its input; `run-bot.test.ts` plays 300
seeded runs with invariants at every step; `race.test.ts` drives the engine the way the
host's table does. **A change to `RULES.md` lands in `shared/run` and its tests in the
same change.** Never start a statement with a call to a function named `declare`.

## How it fits

- `shared/run/`: the rules, pure and dependency-free, everything random from a seeded
  generator keyed by (seed, purpose, …) so a race is fair. `index.ts` is the public
  API: `newRun`, `act` (validates untrusted JSON, returns the next run and its events,
  or `{ error }`), `evaluate`, `scorePlay`, `preview`, the data (`HANDS`, `CHARMS`,
  `ITEMS`, `DEALERS`, the floors), and `botAction` (a decent player for the tests).
- `shared/`: the contract. `protocol.ts` (options, `Line`, `RunView`, `Racer`,
  `GoldenView`), `games.ts`.
- `engine/games/golden-hand/`: the race over the runs (`index`), where each stands
  (`race`), each phone's view (`view`). Pure, survives JSON (the host's page saves it).
- `src/features/golden-hand/`: `GoldenRoom` (the root: picks the screen by the shown
  stage), `table/` (a table: the plate, the charms, the count, the hand, the keys),
  `map/` (the floor before a table: sit down or slip past), `shop/`, `end/` (the pay,
  the run's end, the race board), `fx/` (the director plays `view.log` into
  `shownStore`; `scripts/` one per event; `pulse-store` makes a card or a charm say what
  it added), `sheets/`, `lobby/`, `door/`, `art/` (a loop runs only under class `live`),
  `lib/` (format, preview, sort, bests).
- `lib/sound.ts`: the game's own Web Audio (card flicks, the count's ticks, a bell for
  the mult, a drum for ×, chips, a dealer's low note, a gong, a vibraphone riff).

A view stays under the relay's 16 KiB frame (a test keeps it under 12 KiB). Players are
ids; `scores` gives every run's points with a rank by reach, then points.

## Serving

`dist/` is the game. The fixtures serve `../` and answer `/golden-hand/` from `dist/`, so
build before opening it in the app. In the platform Makefile's `ARCADE`. Production:
https://games.ga3da.fun/golden-hand/, the folder sent alone
(`../../gathering/deploy/hetzner/README.md`, "One game alone"); to update it, build,
check, and send the folder again. It hides the bar in play (app build 6 or later on Android).
