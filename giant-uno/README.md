# بقت وحدة! · ONE LEFT!

The colour-and-number card game for گعدة (`arcade.giant-uno`), 2–10 players,
every one on **their own phone** in one of گعدة's rooms, each hand hidden from
the others; or alone on one phone against one to five computer players
(«ضد الكمبيوتر», in a plain browser too). Arabic-first (RTL), mobile-only. The rules are the Giant edition's
(https://officialgamerules.org/game-rules/giant-uno/), cards and all; on a
phone every card is giant anyway. Built on the same kit as the other arcade
games in `gathering_games/` (from لگطها!'s copy), as a project of its own.

## The game

- **The deck** is the box's 108 cards (`shared/data/deck.ts`): per colour
  (red, yellow, green, blue) one 0, two of each 1–9, two each of skip,
  reverse and draw two; then 2 wilds, 4 wild draw fours and the Giant
  edition's 2 blank **wild customizables**. A card's id is the same card on
  every phone; never reorder.
- **A turn**: play one card that matches the top of the pile by colour,
  number or symbol, or any wild (calling its colour). Or draw one: if it
  fits it may be played (only it), else the turn passes. Drawing with a
  playable card in hand is allowed, as the box says.
- **The cards**: skip (the next player loses the turn), reverse (with two at
  the table it works as a skip), draw two (the next draws 2 and loses the
  turn), wild (any colour), wild draw four (the next draws 4 and loses the
  turn; legal only holding none of the colour to follow).
- **The challenge**: a wild draw four can be challenged by its victim. The
  player who played it shows their hand to the challenger alone; held the
  colour → they draw 4 and the challenger plays; held none → the challenger
  draws 6 and loses the turn.
- **«وحدة!»**: said on the way down to one card (from two cards held, or
  right after). Down to one without it, anyone else may catch the player
  («مسكته!») until the next move: 2 cards. Drawing takes the call back.
- **The first card turned up** acts as the box says: a skip skips the first
  player, a reverse starts with the dealer the other way, a draw two hits
  the first player, a wild lets the first player call the colour, a wild
  draw four goes back in the deck. The first dealer is the highest card
  turned up (symbols count 0); each next hand, the deal moves one seat on.
- **Going out** ends the hand; a last draw two or draw four still lands
  first, and counts. An empty draw pile is the discards under the top,
  shuffled.

### What the host picks in the lobby

| Setting | Choices |
| --- | --- |
| كم نلعب؟ | one hand · hands until a total reaches 200 · 500 (the box) |
| شلون نحسب؟ | whoever goes out scores the cards everyone else holds (numbers at face value, skip/reverse/+2 20, wilds 50, the blank wilds 40) · the box's other count: everyone adds up their own hand, the fewest win |
| جوكر القاعدة | what the two blank cards do, agreed before the deal (the box leaves it to the table; these are its examples and two common ones): **دور ثاني** play again · **بدّل الورق** swap hands with a player you pick · **دوّر على اللون** the next player draws until your colour turns up and loses the turn · **ذب اللون** discard every card of your colour with it · **جوكر عادي** a plain wild |

Every blank wild also calls a colour. Played as the last card it goes out
without its rule (nothing left to swap or dump), except the hunt, which
still lands like a last draw card.

### Scores for گعدة

`room.end({scores})`, highest best: with a target, each player's total (below
zero under the other count); for one hand, the points the winner went out
with, and for everyone else what they were left holding, below zero. گعدة
ranks them. Stacking draw cards is a house rule the box mentions but does
not play, so it is left out.

### Turns over Wi-Fi

A move has 30 s (12 s after drawing, 15 s for a colour or a challenge);
then it is made for the player: one card drawn and kept, the colour most of
their hand is in, the four drawn. A player whose phone has gone gets 5 s.
Between hands the next deal comes in 15 s, or when the host taps «وزّع هسه».

## Against the computer

«ضد الكمبيوتر» on the front door (inside گعدة outside a room, and in a plain
browser) opens a short setup: how many computer players (1–5, 3 at first),
one hand or to 200, and the blank cards' rule (the room's pickers,
`TileChoice` and `HousePicker`); the count is always the box's (whoever goes
out scores what the others hold). «يلا نلعب» deals at once on this phone: no
room and no relay. The engine runs in the page (`lib/solo/solo-table.ts`),
the player's screen is the room's own hand UI drawn from the engine's view
of their seat, and every line reads as it does in a room. The engine's
clock still runs (30 s a move, the next hand in 15 s or «وزّع هسه»); put
away (the page hidden), the table stops and its clock with it. The game's
end shows the room's hand-over screens, then «مرة ثانية» (the same setup,
a fresh table) or «رجوع لباب اللعبة». The leave key asks first in the
middle of a hand. A reload goes back to the front door: a game against the
computer is not saved.

The computer players have Iraqi names (`data/bot-names.ts`: men's names,
since the table's lines word everyone one way) and move after a person's
pause, never at once. Their brain is `engine/games/giant-uno/bot.ts`, pure
over the view of its own seat (it never sees another hand):

- **A card**: the one that keeps it in the colour it holds most (and sheds
  high numbers); its skips, reverses and draw twos are saved for the player
  next to it when that player is down to two cards or one, a Draw Four only
  when it holds none of the colour (a bluff, sometimes, against a player
  about to go out), a wild's colour the one it holds most. The blank card
  by the rule: a swap only with a smaller hand (the fewest cards at the
  table), a dump for most of its colour, a hunt like a draw card. Nothing
  fits: it draws, then plays the card drawn or passes. With the pile empty
  it plays whatever fits rather than pass for ever.
- **«وحدة!»**: said before going down to one, forgotten one time in five
  (then remembered late, sometimes). The others catch a player who forgot
  (each, a bit under half the time, 1.5–2.6 s in), and the next move waits
  a little longer so the player can catch them too.
- **A Draw Four on it**: challenged only when the odds the player held the
  colour (their count against the colour's share of the cards it cannot
  see) are 70% or more.
- **The first colour** on a wild turned up: the colour it holds most.
- **Pace**: 0.8–1.4 s a move, 1.2–1.9 s to think over a colour or a Draw
  Four, 2.4–3 s while someone could still be caught. Each choice is rolled
  once per situation (`seeded`), so it never changes its mind on a redraw.

### The `points` board

A hand the player wins against the computer is a score: its points, what
the computer players were left holding (`lib/solo/board.ts`). The phone
keeps its own best (`lib/solo/solo-score.ts`, shown on the door and under
the hand won, «رقم قياسي جديد!» when beaten). In an app with boards
(`gathering.scores`, `../../gathering/docs/SCORES.md`) the hand is also sent
to the `points` board and the friends' board shown under it (rank, name,
best, «إنت» on the player's row). A lost hand sends nothing; an app without
boards, a browser, or a refusal (`invalid_fields`, `too_many_requests`, …)
says nothing and never holds the screen. The manifest declares the board,
`order: high`, from 0 to 1220: the whole deck's points, the most a hand can
be won for (every card but the last one played left in the others' hands),
whatever the number of computers.

## How a round runs

```
host's phone                         گعدة relay                 other phones
┌───────────────────────────┐   room.send(view, {to})   ┌──────────────────────┐
│ Table (lib/gathering)     │ ─────────────────────────▶│ draws its own view   │
│  engine/ (pure rules)     │ ◀───────────────────────── │ {k:'sync'|'act'}     │
│  mailer: ≤ 20 frames/s    │                            │                      │
└───────────────────────────┘                            └──────────────────────┘
```

- Opened from the store, outside a room, the game greets the signed-in player
  and offers «العب ويا ربعك» (`room.create()`) and «انضم لغرفة»
  (`room.join()`); the room's lobby then takes the game's place. «ضد
  الكمبيوتر» under them plays on this phone alone (above).
- گعدة opens the game on every phone when the host starts a round. The
  host's page deals and sends each phone its own `RoomView`: its own hand,
  everyone else's count. A hand never travels anywhere else.
- The host ends the round («النتائج» once it is decided, or «إنهاء الجولة»
  any time): `room.end({scores})`. «العب مرة ثانية» in گعدة opens a fresh
  page for the next round in the same room.
- A host's page reload resumes the round from localStorage; a host who
  leaves the room ends a round under way.
- Tournaments: the game seats two, so its front door offers both formats
  (`tournament.create()` without a format: the app's sheet asks).

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; open `http://localhost:5173/?dev&name=P1` in several tabs to play one room across them, or `?dev&door&name=P1` for the front door as the app shows it outside a room («ضد الكمبيوتر» with a stand-in friends' board) |
| `bun run build` | `tsc -b`, then the page into `dist/` (the manifest included) |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the deck, every rule in a scripted hand, 500 games played out by bots, the host's table over a fake relay; the computer's every decision, 400 games against it, 150 more on the solo table's clock, the board's score and bounds |
| `bun run fonts` | re-download the self-hosted fonts into `src/fonts/` |

## Project structure

```
engine/                 the rules, run on the host's phone
├── engine.ts           the engine contract + helpers
└── games/giant-uno/    rules (state, deal, draw, scoring), moves (one function a move), words (each phone's lines), index (the engine), bot (the computer player)
shared/                 the view and options, the 108 cards
src/
├── lib/gathering/      bridge, table (the host's room), mailer, wire, dev-bridge (+ dev-scores)
├── lib/solo/           against the computer: solo-table (the engine on this phone), board (the score), solo-score (the bests, the board)
├── lib/realtime/       the store the screens read (useRealtime / realtime.*)
├── features/room/      the round's screen: front door, lobby, play, round over
├── features/intro/     the title over the front door
├── features/door/      the front door's parts: the logo, the showcase, the keys, the sheets (friends, computer, tournament, rules)
└── features/giant-uno/ cards/ (the SVG cards), table/ (seats, deck, pile, dock, hand, panels), fx/ (the flights), end/ (a hand's end, the score, the friends' board), lobby/ (the setup, the rules)
public/.well-known/     the manifest, copied into dist/
test/                   giant-uno.test.ts, table.test.ts, bot.test.ts, solo.test.ts (helpers.ts: shared)
art/icon.png            the store tile (art/icon.svg its source, both from `bun scripts/render-icon.ts`; the registry keeps its copy under the api's FILES_DIR; re-upload after a wipe: PUT /v1/admin/games/arcade.giant-uno/icon)
```

## The look

Game night at the card table: the feel of the classic colour-and-number card
game in a drawing of its own. A red table with rays, white-bordered cards with a
white disc and the number outlined in ink, cream panels and gold keys on hard
ink shadows, Lalezar for the big words. Cards fly from hand to pile and from the
deck to whoever draws. `DESIGN.md` has the tokens, the screens and the rules.
