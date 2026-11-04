# CLAUDE.md

انقلاب · COUP (`arcade.coup`): Coup by the box's rules
(officialgamerules.org), the Inquisitor as the host's other fifth
character, as its own mini app in گعدة: 2–6 players, each on their own
phone with two cards nobody else sees; the room is گعدة's and the host's
phone runs the game. React 19 + Vite 8 + Tailwind v4 + shadcn (radix-nova,
RTL). Arabic, RTL, mobile-only, portrait. Its look is its own, NOT the
arcade's (no pixel font, no neon, no CRT). See README.md.

It is a project of its own: nothing here imports from another game, the
platform (`../../gathering`) or the app (`../../gathering_app`). The kit it
shares with the other arcade games (`lib/gathering/`, `lib/realtime/`, the
room's screens' logic, the engine contract) is a copy cut down to what this
game uses (from طاولي's); a fix to the kit lands in each game that has it.
This copy's table refuses a start until two pages are up, and with more
than six.

## Checks

`bun run build` (`tsc -b`, then `vite build` into `dist/`), `bun run lint`
and `bun run test` must all be clean. Never `npm` — the lockfile is
`bun.lock`. After any rules change, `test/bots.test.ts` is the safety net:
600 rounds of bluffing bots, every card of the box in exactly one place
after every step (`sound()` in `test/helpers.ts`).

Never start a statement with a call to a function named `declare`: Bun's
transpiler reads `declare(…)` as TypeScript's `declare` and drops the line
(that is why the move is `announce`).

## Serving

`dist/` is the game: `index.html`, one script, one stylesheet, the fonts
and the manifest `dist/.well-known/gathering-game.json` (its source is
`public/.well-known/`; whoever serves it fills in `${PUBLIC_URL}`). On the
laptop the platform's fixtures server serves `../` (`gathering_games`) and
answers `/coup/` from this folder's `dist/`, so build before opening it in
the app. The registry lists it as `arcade.coup`. It is in the platform
Makefile's `ARCADE`.

## The game's parts

`shared/data/court.ts` (a card's id is the card on the wire: three per
character in `COUP_ROLES` order, so never reorder it; `courtOf` the deck,
`ACTIONS` what each costs, claims and who blocks it, `actionsIn` the keys
by the fifth character) → `shared/data/names.ts` (Arabic names,
`coinsWords`) → `shared/protocol.ts` (`CoupOptions`, `CoupView`,
`CoupEvent`: public data only, never a face-down card) →
`shared/random.ts` (crypto; `setRandomSource` for tests) →
`engine/games/coup/`: `rules.ts` (the state, `deal`, `blockRoles`,
`mayChallenge`, `waitingOn` (who may still answer the window open),
`prove` (a card shown goes back for another), `reveal`, `placeOf`),
`flow.ts` (`drain` takes the cards owed, then the step waiting: `resolve`
lands the action, `reopen` the target's block after a lost challenge,
`stands` a block held, `endTurn`, `finish`, `nextGame`), `moves.ts` (one
function a move: `announce`, `challenge`, `block`, `pass`, `lose`, `keep`,
`show`, `decide`; `timedOut` the clock's quiet choice), `words.ts` (each
event worded for one phone), `index.ts` (the engine: options, settle
(windows shut when no phone here is left to answer; an absent player's
decision cut to `AWAY_MS`), wake, the view, `yourTurn`, `scores`) →
`test/` → `src/features/coup/`: `CoupRoom` (the table), `SeatGrid` +
`SeatTile` (the others), `CourtCenter` (treasury, deck, `ClaimBoard` or
whose turn with `Countdown`), `EventLog`, `MyHand` (+ `veil-store`: cards
face down until held), `ActionDock` → `ActionGrid`, `TargetPicker`,
`RespondKeys`, `CardChoice` (a loss, an exchange, a card shown),
`ExamineVerdict`; `CourtCard`, `CardBack`, `FlipCard`, `Emblem` (from
`data/emblems.ts`, generated from `art/emblems/`), `CoinCount`;
`GameEnd` + `GoldLeaf`; `CheatSheet` (the summary card); `CoupLobby`,
`OptionsPicker` + `options-store.ts`, `CoupRules` (+ `data/rules.ts`),
`CourtFan` (the front door) → `fx/`: `plan.ts` (what each event looks and
sounds like), `FxLayer` (plays new lines in order, never a backlog;
nothing while the page is hidden), `fx-store.ts`, `Flight`, `Stamp`,
`SeatMark`, `Glow` → `features/room/components/` (the round's screens) →
`features/intro/` (`GateIntro`: the seal breaks, the doors open) → the
manifest in `public/.well-known/` (`pace: turn`, players 2–6).

## Words

Iraqi, light: ورقة a card, نفوذ influence, البلاط the court deck, الخزنة
the treasury, «ما أصدّگ!» a challenge, «أصدّه» a block, «خلّيه يمرّ» let it
go, انطرد / منفي out, «يحكم البلد» wins. The characters: الدوق، القاتل،
القبطان، السفير، المحقّق، الكونتيسة. Western digits; a signed amount inside
an Arabic line goes in an LTR island (`dir="ltr"` or `signed()`), or «+3»
reads «3+». An engine line is worded per phone (`words.ts`): «سرقت عملتين
من علي» on the thief's, «علي سرق منك عملتين» on the victim's.

## Components

- One component per `.tsx`, named like the file, named export, ≤ 200 lines.
  Hooks: one per file, ≤ 120 lines. Pure helpers → `lib/`, tables → `data/`.
- shadcn first (`Button`, `Toggle`/`ToggleGroup`, `Checkbox`, `Label`,
  `Accordion`, `Sheet`). Never a `div` with `onClick`. A new look used twice
  = a new `cva` variant in `components/ui`.
- Radix groups need the `DirectionProvider` in `main.tsx`.
- Icons: lucide only (the emblems, the crown and the coin are illustration).
  Icon-only buttons get an Arabic `aria-label`; tap targets ≥ 44px. A card
  is `role="img"` with its Arabic name. An emblem inside a `Button` or a
  `Toggle` takes a `size-*` class, or their icon rule shrinks it to 16px.

## Styling (the palace's tokens, `src/index.css`)

- Tokens only: `bg-palace`, `bg-velvet(-raised, -deep)`, `text-ink(-soft,
  -faint)`, `border-hairline(-strong)`, `gold*`, `crimson*`, `jade`,
  `azure`, and each character's `duke`, `duke-2`, `duke-deep` (…the same
  for `assassin`, `captain`, `ambassador`, `inquisitor`, `contessa`; their
  class sets are `lib/roles.ts`); `rounded-control|button|card|sheet|court`;
  `shadow-slab`, `shadow-key`, `shadow-court`; `palace-ground`, `gold-face`,
  `crimson-face`, `coin-face`, `court-back`. No arbitrary values
  (`text-[13px]`, `bg-[#…]`); bracket syntax only for selectors.
- Fonts: `font-decree` (Lalezar, one heavy weight: titles, claims, stamps,
  short words only), `font-sans` (IBM Plex Sans Arabic: every sentence),
  `font-crest` (Cinzel: COUP, the cards' Latin names).
- Logical properties (`ps-` `pe-` `ms-` `me-` `start-` `end-`). Pictures
  (the card back, the doors, the effects layer) are `dir="ltr"`.
- `cn()` for conditional classes; `style={{}}` only for runtime values
  (delays by index, the effects' screen positions, a fuse's share).

## Motion and sound

Transform/opacity only. Entrances and loops are keyframes in `@theme`
(`animate-rise-in`, `animate-lay-down`, `animate-unroll` for a claim,
`animate-stamp`/`animate-shockwave`, `animate-slash`, `animate-hurt`,
`animate-flash`, `animate-float-up`, `animate-bump` for a purse,
`animate-gate-*`/`animate-seal-*` for the intro, `animate-orbit`,
`animate-glint` on card backs, `animate-crown`, `animate-leaf`,
`animate-lamp` for the turn's seat). Card flips and flights are framer
`m.*` (never `motion.*`) under `<LazyMotion>`; a coup's jolt is the Web
Animations API on `[data-fx="table"]`. Effects find their places by
`data-fx` (`seat:<id>`, `purse:<id>`, `treasury`, `court`). Sounds are
made in `lib/sound.ts` and play only after the first touch.

## State & realtime

- One page is one round of one room (gathering_app/docs/GAME_BRIDGE.md).
  The host's page runs the game: `lib/gathering/table.ts` over the engine.
  Other pages send `{k: 'sync' | 'act'}` and draw the `RoomView` they are
  sent alone. A hand is the secret: never in a message to the whole room,
  nor in the room's state blob; the manifest says `state: none`. An
  exchange's cards go to the actor's view only, an examined card to the
  Inquisitor's only.
- Every move clones the state (`structuredClone`) and changes the clone; a
  refusal is an Arabic `{ error }` shown as a toast on that phone.
- Deadlines are host epoch ms (`until`); phones count down with
  `clockOffset`. `wake` plays the quiet choice (`timedOut`).
- `yourTurn` rings only for what waits on this phone alone or lands on it:
  its turn, a card to give up, an exchange, an examination, an action aimed
  at it, a block on its action. An open window for anyone does not ring.
- With more games to win, they follow in the one round. The host ends the
  round with `realtime.finish()` → `room.end({scores})`.
- In a plain browser, `?dev&name=…` in two to six tabs plays one room across
  them (`lib/gathering/dev-bridge.ts`); the room's code is fixed, so clear
  the origin's localStorage before a fresh table or the host restores the
  last one. Without `?dev`, the front door.
