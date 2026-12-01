# CLAUDE.md

معركة الأساطيل · Battle of the Fleets (`arcade.fleet`, folder `fleet/`): two hidden fleets on
a 9×9 grid as its own mini app in گعدة: two players each on their own phone in a room, or
one against the computer (الملازم، الرائد، الأدميرال); a classic battle (one shot a turn)
or an advanced one (three attacks a turn, special weapons). The room is گعدة's; the host's
phone runs the game. React 19 + Vite 8 + Tailwind v4 + shadcn, framer `m.*`. Arabic, RTL,
mobile-only, portrait, **neutral Arabic** (not the arcade's Iraqi). See `README.md`,
**`RULES.md` for every rule**, and **`DESIGN.md` for the look, the layers and the rules of
the code**.

It is a project of its own: nothing here imports from another game, the platform
(`../../gathering`) or the app (`../../gathering_app`). The kit (`lib/gathering/`,
`lib/realtime/`, the room's screens, the engine contract) is a copy from اليد الذهبية's
(neutral Arabic, `scores`), with كش ملك's two-seat rules put back: the Table counts
`extraSeats(options)` (the computer) toward the two seats, and the director paces to the
host's `busyUntil` (chess's `fx/`). A kit fix lands in each game that has it.

Anything that waits for the theatre asks `useBusy(view)`, never the director's flag alone.

## Checks

`bun run build`, `bun run lint` and `bun run test` must all be clean. Never `npm`. The
rules' tests cover every weapon's pattern, every refusal and the officers over hundreds of
seeded battles (never a refused attack, never a repeated cell, hard < medium < easy in
shots); `battle.test.ts` drives the engine the way the host's table does and replays every
event over `shared/shown.ts`. **A change to `RULES.md` lands in `shared/fleet` and its
tests in the same change.** Never start a statement with a call to a function named
`declare`.

## How it fits

- `shared/fleet/`: the rules and the computer, pure: the grid and its radio words, layouts
  (`parseLayout`, `randomLayout`), attacks (`patternOf`, `checkAttack`, `resolve`), what a
  side knows (`learn`), and `botAttack` (it sees only `Knowledge`, never the hidden fleet).
- `shared/`: the contract. `protocol.ts` (options, `FleetEvent`, `FleetView`), `timing.ts`
  (each event's theatre: the engine waits for it, the director plays to it), `shown.ts`
  (the grids as a phone is showing them, moved one event at a time).
- `engine/games/fleet/`: `rules` (the state, `say`, `end`), `moves` (ready, attack,
  resign, claim), `view` (each phone's view: its own fleet only), `index` (options, the
  computer's turns in `wake`, away claims).
- `src/features/fleet/`: `FleetRoom` (the root), `grid/` (the 9×9 grid, the crafts laid
  over it), `setup/` (laying out the fleet), `battle/` (aiming, the weapons, the plates),
  `fx/` (the director, a script per event, missiles, blasts, banners), `end/`, `sheets/`,
  `lobby/`, `door/`, `art/` (a loop runs only under class `live`), `lib/`.
- `lib/sound.ts`: the game's own Web Audio (a radio beep, a launch, a blast, a splash, a
  sonar ping, a sinking, the horn, a bugle).

## Serving

`dist/` is the game. The fixtures serve `../` and answer `/fleet/` from `dist/`, so build
before opening it in the app. In the platform Makefile's `ARCADE`. Production:
https://games.ga3da.fun/fleet/, the folder sent alone
(`../../gathering/deploy/hetzner/README.md`, "One game alone"). It hides the bar in play.
