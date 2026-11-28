# CLAUDE.md

بقت وحدة! · ONE LEFT! (`arcade.giant-uno`): one card game, its own mini app in
گعدة, 2–10 players, each on their own phone with a hand nobody else sees:
the colour-and-number game by the Giant edition's rules (108 cards with two
blank house-rule wilds, Draw Four challenges, «وحدة!» on the last card,
one hand or hands to 200/500). Built on the arcade kit (from لگطها!'s copy);
the room is گعدة's and the host's phone runs the game. Or alone on one phone
against one to five computer players («ضد الكمبيوتر»), no room at all.
React 19 + Vite 8 + Tailwind v4 + shadcn (radix-nova, RTL). Arabic, RTL,
mobile-only, game night at the card table (the arcade look until 2026-11-28).
See README.md, and **`DESIGN.md` for the look, the screens and the rules of the code**.

It is a project of its own: nothing here imports from another game, the
platform (`../../gathering`) or the app (`../../gathering_app`). The kit it
shares with the other arcade games (`components/`, `lib/gathering/`, the look
in `index.css`, the engine contract) is a copy cut down to what this game
uses; a fix to the kit lands in each game that has it. Unlike لگطها!'s copy it
has no host clock (`host-clock.ts`, `ping`/`pong`): turns need the view's
`now`, not a race's milliseconds.

## Checks

`bun run build` (`tsc -b`, then `vite build` into `dist/`), `bun run lint` and
`bun run test` (the deck, each rule in a scripted hand, 500 games of every
size and setup played out by bots with every card accounted for, the host's
table over a fake relay; `bot.test.ts`: each of the computer's decisions in
a scripted hand and 400 games against it, never refused, never stalled;
`solo.test.ts`: 150 games on the solo table's fake clock, the pause, the
board's score and bounds, the `?dev` scores) must all be clean. Never
`npm` — the lockfile is `bun.lock`.

## Serving

`dist/` is the game: `index.html`, one script, one stylesheet, the fonts
and the manifest `dist/.well-known/gathering-game.json` (its source is
`public/.well-known/`; whoever serves it fills in `${PUBLIC_URL}`). On the
laptop the platform's fixtures server serves `../` (`gathering_games`) and
answers `/giant-uno/` from this folder's `dist/`, so build before opening it
in the app. The registry lists it as `arcade.giant-uno` (category `party`).

## The game's parts

`shared/games.ts` (the id and the player limits, in step with the manifest's
`room.players`) → `shared/protocol.ts` (`UnoOptions`, `UnoCard`, `UnoView`)
→ `shared/data/deck.ts` (the 108 cards: an id is a card on the wire, so
never reorder; points, Arabic names, the house rules' words, `signed()` for
a «+2» inside Arabic text) → `engine/games/giant-uno/`: `rules.ts` (the
state, `fits`, drawing with the reshuffle, the deal and the first card, the
hand's end and scoring), `moves.ts` (play, draw, pass, the first colour,
«وحدة!», the catch, the challenge, the clock's moves), `words.ts` (each
event worded for one phone: «لعبت» or «علي لعب»), `index.ts` (the engine:
options, settle, wake, the view, `scores`), `bot.ts` (the computer player:
`botStep(view, rand)`, pure over its own seat's view) → `test/` →
`src/features/giant-uno/`: `cards/` (`CardFace`, `CardMiddle`, `CardCorner`,
`marks`, `CardBack`: the SVG cards), `table/` (`TableScreen` the round,
`TableBar`, `SeatRow` + `SeatPod`, `TableMiddle` with `DrawDeck`,
`DiscardPile` + `TopCard`, `DirectionRing`, `PileStamp`; `EventLine`, `Dock`,
`HandFan` + `HandCard`, `TablePanel` with `ColorWheel`, `ChallengePanel`,
`ShownHand`), `fx/` (`anchors`, `flights` + `FlightLayer`, `usePlayOrigin`,
`useDrawFlights`), `end/` (`HandOver`, `ResultRows`, `SoloScore`,
`FriendsBoard`), `lobby/` (`UnoLobby`, `OptionsPicker` + `uno-store.ts`,
`TileChoice`, `HousePicker`, `data/setup-choices.ts`, `UnoRules`),
`solo-store.ts` → `lib/solo/` (`solo-table.ts` the engine on this phone,
`board.ts` the score, `solo-score.ts` the bests and the board) →
`src/features/intro/` (`TitleScreen`, `IntroGate`, `intro-store`) →
`src/features/door/` (the front door's parts: `DoorBar`, `Logo`, `Showcase` +
`showcase-script.ts`, `CardFan`, `MenuKey`, `ModeTile`, `Emoji`, `GameSheet`
and the sheets `FriendsSheet`, `SoloSheet`, `TournamentSheet`, `RulesSheet`,
`door-motion`) → `features/room/components/FrontDoor|GameLobby|GamePlay`
(where the room's screens hand over to the game) →
the manifest in `public/.well-known/` (`pace: turn`; `scores.boards`: the
`points` board, `high`, 0–1220).

## Components

- One component per `.tsx`, named like the file, named export, ≤ 200 lines.
  Hooks: one per file, ≤ 120 lines. Pure helpers → `lib/`, tables → `data/`.
- shadcn first (`bunx shadcn add <name>` for one `components/ui` doesn't
  have yet): `Button`, `Badge`, `Card`, `Sheet`, `Toggle`/`ToggleGroup`,
  `RadioGroup`, `Tabs`, `Checkbox`, `Input`, `Skeleton`… Never a `div` with
  `onClick`. A new look used twice = a new `cva` variant in `components/ui`.
- Radix groups need the `DirectionProvider` in `main.tsx` — without it they
  render `dir="ltr"` and reverse inside the Arabic page.
- Icons: lucide only (the cards are product illustration, not UI icons).
  Icon-only buttons get an Arabic `aria-label`; tap targets ≥ 44px. A card
  is `role="img"` with its Arabic name («أحمر 7»); in the hand it is a key
  («العب أحمر 7») only while it fits.
- Copy: Arabic inline, light Iraqi dialect (شنو، منو، انطي، هسه). Western
  digits. A signed number inside an Arabic line goes through `signed()`
  (an LTR isolate), or it shows as «2+». Inside a card's SVG the text is
  `direction="ltr"` (SVG text does not take `dir`).

## Styling

- Tokens only (`src/index.css` `@theme`; DESIGN.md lists them): `text-13`,
  `bg-cream`, `text-chalk`, `bg-gold`, `bg-suit-red`…`bg-suit-wild`,
  `fill-suit-*`, `border-ink`, `rounded-card`, `shadow-hard`, `shadow-card`,
  `ink-outline`, `table-ground`… No arbitrary values (`text-[13px]`, `bg-[#…]`);
  bracket syntax only for selectors (`data-[state=on]:`). Spacing-scale
  multiples (`h-13.5`, `w-51`) and fractions (`aspect-2/3`) are fine.
- Semantic colours only; no raw palette (`stone-500`) or hex in components.
  A card's colour comes from `lib/cards.ts` (`SUIT_BG`, `SUIT_TEXT`).
- Logical properties (`ps-` `pe-` `ms-` `me-` `start-` `end-`), never `pl-`/`left-`.
- `cn()` for conditional classes; `style={{}}` only for runtime values.

## Motion

Transform/opacity only. Loops and entrances → CSS keyframes in `@theme`
(`animate-pop`, `animate-slap`, `animate-breathe` for the key waiting on you,
`animate-bob` for the seat on its move, `animate-turn`/`turn-back` for the
ring, `animate-stamp`, `animate-shout`, `animate-flare`…). A card's flight
(hand → pile, deck → hand, seat → pile, deck → seat) is framer's `animate()`
from one measured place to another (`fx/`, DESIGN.md); framer is `m.*`
(never `motion.*`) under `<LazyMotion features={domMax}>`.

## State & realtime

- One page is one round of one room (gathering_app/docs/GAME_BRIDGE.md). The
  room — code, members, start, results — is گعدة's; `lib/gathering/bridge.ts`
  types the calls the game makes, `lib/miniapp.ts` the haptics. With a
  target, the hands to it are dealt inside the one round: the round ends
  when a total reaches it, never a "new game" inside a page.
- The host's page runs the game: `lib/gathering/table.ts` (the old server's
  room, one round) over the engine in `engine/`. Other pages send it
  `{k: 'sync' | 'act'}` and draw the `RoomView` it sends back to them alone
  (`room.send(…, {to})`, `lib/gathering/wire.ts`). A hand is the secret:
  never put one in a message to the whole room, nor in the room's state
  blob (every phone receives it): the manifest says `state: none`. A
  challenged hand goes to the challenger's view only (`shown`).
- Every move clones the state (`structuredClone`) and changes the clone; a
  refusal is an Arabic `{ error }` shown as a toast on that phone.
- Timers are host epoch deadlines (`until`); clients count down with
  `clockOffset` (the view's `now`). The host's `wake` plays a timed-out move
  (draw and keep, the likely colour, accept the four) and deals the next
  hand; `settle` cuts an absent player's move to `AWAY_MS`.
- The turn alert (`yourTurn`) is the same words for a whole turn, so drawing
  does not ring it again; it clears as soon as the move is made (it covers
  the seats, where «مسكته!» is).
- The host ends the round with `realtime.finish()` → `room.end({scores})`
  (the engine's `scores`); گعدة ranks them and plays the next round in a
  fresh page.
- A host who leaves takes the game with them: a game not yet begun moves to
  the new host, one under way ends the round. A host's page reload resumes
  from localStorage (`arcade.table.<room>.<round>`).
- Opened on its own (no room), the game shows its front door
  (`features/room/components/FrontDoor.tsx`): the signed-in player from
  `player.me()`, «العب ويا ربعك» → `room.create({visibility})`, «انضم
  لغرفة» → `room.join()`, refusals in words
  (`features/room/data/room-words.ts`; `cancelled` says nothing). It is a
  title screen on one screen (DESIGN.md "Screen") under `TitleScreen` until
  tapped; every way in opens a sheet.
- Tournaments (`../../gathering/docs/TOURNAMENTS.md`): in an app that has
  them, the front door also offers «سوّي بطولة» → `tournament.create()` with
  no format (the game seats two: knockout duels or a league) and «انضم
  لبطولة» → `tournament.join()`. In a match room `MatchBanner` sits over the
  lobby and `MatchKey` («البطولة») at the table's top; the store reads the match again 1.5 s after `ended`.
- In a plain browser, `?dev&name=…` in several tabs plays one room across
  them (`lib/gathering/dev-bridge.ts`): `bun run dev`. `?dev&door` opens the
  front door instead, as the app does outside a room, with a stand-in
  `scores` (`dev-scores.ts`: bests in memory, three made-up friends).

## Against the computer

- «ضد الكمبيوتر» (a tile on the front door in the app, its big key in a plain
  browser) → `SoloSheet` (1–5 computer players, one hand or to 200, the
  house rule; the count is always `winner`) → `soloPlay.start()` in
  `lib/realtime/connection.ts`: `snapshot.solo`, phase `live`, and a
  `SoloTable` (`lib/solo/solo-table.ts`) instead of a room's `Table`. It
  runs `giantUno` in the page over seats `[player, cpu1…]`, shows the
  player's `RoomView` (code `SOLO`, the player as host) through the same
  `show()` a room's view takes, so the turn alert, sounds and every line are
  the room's. `realtime.act` goes to it; `realtime.close()` and the leave
  key (`soloPlay.askToLeave`) go back to the front door. Nothing is saved:
  a reload is the front door.
- The computer: `botStep(view, rand)` in `engine/games/giant-uno/bot.ts`,
  fed each computer seat's own `view` (never the state: no peeking) and a
  `seeded` rand per situation (the table's salt, the seat, `state.n`), so a
  choice is rolled once. The table schedules the soonest step of all the
  computer seats (each says how long it waits: never under 0.8 s) beside the
  engine's own clock, and redoes both after every change. A step the
  engine refuses (never expected) is passed over until the game moves on;
  the clock covers it. Hidden page (`visibilitychange`): `pause()` stops
  both timers, `resume()` moves `until` on by the time away.
- A hand ends → `handOver(view)` once a hand → `recordHand` (the phone's
  best in `arcade.giant-uno.best.v1`; then, only when `scoresOf(bridge)` is
  there, `scores.submit({ board: 'points', score })` and `scores.board`);
  every refusal is silent. A lost hand sends nothing. The game over →
  `celebrate()`, and «مرة ثانية» / «رجوع لباب اللعبة» in `HandOver`.
- `gathering.scores` is optional on the typed bridge (an app from before
  scores has none): reach it through `scoresOf(g)`, never `g.scores`
  directly. Keep `BOARD_MAX` (`DECK_POINTS`) and the manifest's `max` in
  step; the test reads the manifest.
