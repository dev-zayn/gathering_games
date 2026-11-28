# لگطها! · QUICK EYE

A speed-matching party game for گعدة (`arcade.spot-it`), 2–8 players, every
one on **their own phone** in one of گعدة's rooms. Arabic-first (RTL),
mobile-only. The well-known card game where any two cards share exactly one
symbol (rules: https://officialgamerules.org/game-rules/spot-it/), with the
box's five mini-games, and **ضد الساعة**, a time attack for one player on
their own phone with no room. Built on the same kit as the other arcade games in
`gathering_games/`, as a project of its own.

## The game

- **The deck** is the projective plane of order 7
  (`engine/games/spot-it/deck.ts`): 57 cards of 8 symbols, any two cards
  sharing exactly one symbol, every symbol on 8 cards. The box prints 55 of
  them. The symbols are 57 things of an Iraqi market, each drawn for the game
  (`shared/data/spot-symbols.ts`, `src/art/symbols/`), each card a brass tray
  laid out with its own sizes and turns (`src/features/spot-it/lib/layout.ts`).
- **A catch** is a tap on the shared symbol. Everyone plays at once. A wrong
  tap freezes you for 2 s (`FREEZE_MS`), so you can't just tap everything.
- **The host picks one of five mini-games** in the lobby:

| Mini-game | Board | A catch | Ends | Wins |
| --- | --- | --- | --- | --- |
| البرج · The Tower | middle card over yours | the middle card goes on your tower, the next one is drawn | the draw pile runs out | the tallest tower |
| البير · The Well | the well over your pile's top | your card goes into the well | someone empties their pile | that player |
| البطاطا الحارة · Hot Potato | your card over everyone's | tap the symbol on THEIR card: they get all your cards | one player holds the whole deal (5 deals) | the fewest cards lost |
| الهدية المسمومة · Poisoned Gift | middle card over everyone's | tap the symbol on THEIR card: the middle card goes to them | the draw pile runs out | the fewest cards |
| الثلاثي · Triplet | 9 cards face up | a symbol on three cards: you take those three | no triplet left and none to deal | the most cards |

  Triplet deals three more cards whenever no symbol shows on three (the box
  leaves that case open). Scores for گعدة's results are each mini-game's own
  count, below zero where the fewest win; گعدة ranks them. The box's
  tournament points (+5, +10, −20…) are left out: گعدة's tournaments already
  score each round by place.

## ضد الساعة · Time attack (one player)

The front door's «ضد الساعة» key (card «العب لحالك», under the room's keys)
plays on this phone alone: no room, no relay, so it works in a plain browser
and inside گعدة outside a room alike.

- **The deal**: a fresh shuffle of the 57 each run, 21 dealt: one into your
  hand, twenty on the pile. The same 3 · 2 · 1 face down as a round
  (`COUNTDOWN_MS`), then the clock starts.
- **A catch**: the symbol your card shares with the pile's (tapped on either
  card, as the tower takes it) takes the pile's card into your hand and turns
  up the next. Any two cards share exactly one symbol, so there is always
  one.
- **A miss** freezes you for 2 s (`FREEZE_MS`, the room's `FreezeCover`),
  and the clock keeps running.
- **The score** is the time from the go to the twentieth card, in ms, shown as
  seconds and tenths (cut, as a stopwatch cuts). The end shows it against the
  phone's best («رقم جديد!», «ما كسرت رقمك», «أول وقت إلك!»), the run's misses,
  «مرة ثانية» (a new shuffle) and «رجوع» (the front door).
- **The phone's best** is kept in localStorage (`arcade.spot-it.sprint.v1`),
  whatever the app has.
- **The platform's board** (`../../gathering/docs/SCORES.md`): the manifest
  declares `scores.boards: [{ id: "sprint", order: "low", min: 8000, max:
  900000 }]` (8 s is 400 ms a card, past anyone's eye; 15 minutes is a
  phone left on the table). In an app whose bridge has `gathering.scores`,
  the end then sends the time (`scores.submit`, only when inside the bounds)
  and reads `scores.board('sprint')`: the player and their friends, the
  first five and the player under them when further down, «أنت» on their
  row. The end screen never waits on it and never shows a refusal; with no
  friends on the board, or no `gathering.scores` (an older app, a browser),
  it shows nothing more.

## A fair race over Wi-Fi

A reaction race must not be won by the phone nearest the host, nor by the
host's phone itself, which runs the game:

1. **Synced reveals.** Each card carries `at`, a time on the host's clock.
   Every phone keeps it face down until then. Guests read the host's clock
   NTP-style (`lib/gathering/host-clock.ts`: `ping`/`pong` through the relay,
   half the round trip, the fastest of the recent samples), not from a view's
   `now`, which is a whole one-way trip old.
2. **Stamped taps.** A tap carries `at` on the host's clock. The engine clamps
   it between the moment its cards showed and the moment it arrived.
3. **A short window.** The first right claim waits `WINDOW_MS` (250 ms) for
   any claim tapped earlier on a slower phone; then they are applied earliest
   first, each checked again. A claim on cards that changed since is late
   («سبقوك عليها»), never wrong, so it never freezes anyone.
4. A new card lands face down for `REVEAL_MS` (700 ms) on every phone: time
   for the catch line, and for the view to reach every phone before the next
   race begins.

## How a round runs

```
host's phone                         گعدة relay                 other phones
┌───────────────────────────┐   room.send(view, {to})   ┌──────────────────────┐
│ Table (lib/gathering)     │ ─────────────────────────▶│ draws its own view   │
│  engine/ (pure rules)     │ ◀───────────────────────── │ {k:'sync'|'act'|     │
│  mailer: ≤ 20 frames/s    │                            │  'ping'}             │
└───────────────────────────┘                            └──────────────────────┘
```

- Opened from the store, outside a room, the game greets the signed-in player
  and offers «العب ويا ربعك» (`room.create()`) and «انضم لغرفة»
  (`room.join()`); the room's lobby then takes the game's place.
- گعدة opens the game on every phone when the host starts a round. The
  host's page deals and sends each phone its own `RoomView`.
- The host ends the round («النتائج» once the mini-game is decided, or
  «إنهاء الجولة» any time): `room.end({scores})`. گعدة ranks them, shows them
  in the room's lobby, and «العب مرة ثانية» opens a fresh page for the next
  round in the same room, where the host can pick another mini-game.
- A host's page reload resumes the round from localStorage; a host who
  leaves the room ends a round under way.
- Tournaments: the game seats two, so its front door offers both formats
  (`tournament.create()` without a format: the app's sheet asks).
- Under them, «ضد الساعة» for one (above), then the rules.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; open `http://localhost:5173/?dev&name=P1` in several tabs to play one room across them; `?dev&door` the front door as in گعدة (its room and tournament keys answer «cancelled»), with a stand-in `scores` (the tab's bests in memory, three made-up friends); with no `?dev`, the front door outside the app, where ضد الساعة plays without a board |
| `bun run build` | `tsc -b`, then the page into `dist/` (the manifest included) |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the deck, the race, all five mini-games played out by bots, the host's table over a fake relay, and ضد الساعة (the deal, the catch, the freeze, the finish, the record, the board) |
| `bun run fonts` | re-download the self-hosted fonts into `src/fonts/` |

## Project structure

```
engine/                 the rules: a round's, run on the host's phone; ضد الساعة's, on the player's
├── engine.ts           the engine contract + helpers
└── games/spot-it/      deck (the plane), rules (the five mini-games), index (claims, the window, the view), sprint (ضد الساعة, its board's bounds)
shared/                 the view, the options, the 57 symbols
src/
├── lib/gathering/      bridge, table (the host's room), mailer, wire, host-clock, dev-bridge, dev-scores
├── lib/realtime/       the store the screens read (useRealtime / realtime.*)
├── art/                the market's drawings: the palette, the 57 symbols, the tray, its cloth, the ice, the finger
├── components/souq/    the awning, the tin sign, the tag, the board, a symbol on its coin
├── features/intro/     the title screen over the front door
├── features/door/      the front door's parts and its sheets
├── features/room/      the round's screen: front door, setup, play, round over
├── features/spot-it/   the mini-game picker, the trays, the boards
└── features/sprint/    ضد الساعة: the run, the end, the friends' board, the phone's best
public/.well-known/     the manifest (with the `sprint` board), copied into dist/
scripts/                render-symbols.tsx (the symbols' contact sheet), render-icon.tsx (favicon and store tile), selfhost-fonts.mjs
test/                   spot-it.test.ts, table.test.ts, sprint.test.ts
art/icon.png            the store tile, drawn by scripts/render-icon.tsx (the registry keeps its copy under the api's FILES_DIR; re-upload after a wipe: PUT /v1/admin/games/arcade.spot-it/icon)
```

## The look

سوگ الشورجة at noon: jute underfoot, the stall's sumac-and-cream awning across
the top, every card a brass tray seen from above with eight of the market's
things on it (a cloth over it until it is turned up), painted tin signs in the
sign painter's hand (Lalezar), paper price tags for counts. Teal is the hand's
reach, turmeric is yours, sumac the other stalls' and what hurts, pistachio a
catch, and a wrong tap lands you under a block from the ice seller. The 57
things are drawn stickers, the same on every phone. `DESIGN.md` has the
palette, the art's rules and the screens.
