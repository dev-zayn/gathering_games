# CLAUDE.md

برا السالفة, rebuilt (`arcade.outsider-2`, folder `outsider-2/`): the
who-doesn't-know-the-word party game for 3–12 players, each on their own phone in
گعدة's room; the host's phone runs the game. React 19 + Vite 8 + Tailwind v4 +
shadcn, framer `m.*`. Arabic, RTL, mobile-only, portrait. See `README.md` for the
rules and the choices, and **`DESIGN.md` for the look, the layers and the rules of
the code**. The first version (`../outsider`, `arcade.outsider`) stays as it was;
nothing here comes from it but the idea and the word lists.

It is a project of its own: nothing here imports from another game, the platform
(`../../gathering`) or the app (`../../gathering_app`). The kit (`lib/gathering/`,
`lib/realtime/`, the room's screens' logic, the engine contract, the director) is
a copy of طابو's (`../monopoly`), cut to what this game uses: no computer
players, no game on one phone. A kit fix lands in each game that has it.

## Checks

`bun run build` (`tsc -b`, then `vite build` into `dist/`), `bun run lint` and
`bun run test` must all be clean. Never `npm`. Every helper move in `test/` replays
its events over every phone's screen through `shared/shown.ts` and demands the
truth: **an event missing from the log is a bug**. `test/fuzz.test.ts` plays two
hundred random games (phones dropping, clocks running out, keys `can` doesn't
offer) with the invariants at every step: one outsider, the outsider's view never
holding the word before the guess, a view under 13 kB. Never start a statement with
a call to a function named `declare`.

## How it fits

- `shared/`: the contract. `data/categories.ts` (a category's name is its id on
  the wire and in a saved set-up), `data/prompts.ts` (typed talk's ready lines and
  length limits), `words.ts` (lines as secrets, the loose spelling that catches the
  word typed), `protocol.ts` (options, moves, `SalfaEvent`, `SalfaView`, `Can`),
  `timing.ts` (each event's theatre: the engine waits for it, the director plays
  to it), `shown.ts` (the table as a phone shows it, moved one event at a time).
- `engine/games/salfa/`: `rules` (the state, `say`, `arm`), `deal`, `vote` (the
  turns, the count, the unmasking, the points), `flow` (`tidy`, the clocks),
  `moves`, `view`, `index`. Pure, cloned per move, survives JSON (the host's page
  saves it). Nothing secret in an event: the log goes to every phone.
- `src/features/salfa/`: `SalfaRoom` (the root: a column of `TopBar`, `Stage`,
  `Dock`), `stage/` (the rug, the tray, the seats round it from `useShown()`;
  in the vote a seat is a key), `fx/` (the director, `scripts/` one per event,
  `moments/` what they show), `hud/` (the top bar, the clock, the dock's panels
  per phase, the hold-to-peek card, the composer), `sheets/` (more, card, the
  typed talk, rules), `lobby/` (the set-up store, the pickers, the group's own
  categories), `door/` (the front door: one screen, no scroll at 360×640; the
  logo over its ribbon, `WordShowcase` the game in one picture, a big key and
  tiles that each open a sheet; its entrance plays as the title lifts,
  `features/intro/intro-store`), `end/`, `art/` (faces, props; a loop runs only
  under class `live`).
- `lib/sound.ts`: the game's own Web Audio; `setSoundOn` is the switch in «أكثر» and on the front door.

The dock keeps its height while the theatre plays, so the seats never move under
a flight. A view stays under the relay's 16 KiB frame (typed lines are capped at
70 and 40 letters for that).

## Performance

The lesson from طابو (`../monopoly/CLAUDE.md`, "Performance"): **a CSS animation
inside an SVG promotes its element to a layer even when paused**, so `art.css`
strips animations from anything not under `.live` (`.art-once` for bursts). Keep
one or two things `.live` on a screen (the talking face, the tray's steam), never
a row of them. Measure on Android, not on the Mac.

## Serving

`dist/` is the game. The fixtures serve `../` and answer `/outsider-2/` from
`dist/`, so build before opening it in the app. To put it on ga3da.fun on its own:
build, check, and send the folder (`../../gathering/deploy/hetzner/README.md`,
"One game alone"), then register `https://games.ga3da.fun/outsider-2/` in the
console.
