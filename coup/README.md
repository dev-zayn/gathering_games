# انقلاب · COUP

Coup for گعدة (`arcade.coup`): 2–6 players, each on **their own phone** in
one of گعدة's rooms, each holding two court cards nobody else sees.
Arabic-first (RTL), mobile-only, portrait. The rules are the box's
(https://officialgamerules.org/game-rules/coup/), with the newer edition's
Inquisitor as the host's other pick for the fifth character. Built on the
kit the arcade games share (from طاولي's copy), as a project of its own,
with a look of its own (see "The look").

## The game

- **The court**: 15 cards, three each of five characters: the Duke, the
  Assassin, the Captain, the Contessa, and the Ambassador or the Inquisitor
  (the host's pick). Two cards and two coins each; of two players, the one
  who starts has one coin. A face-down card is an influence; a lost one
  turns face up for everyone. Both lost: out of the game.
- **A turn** is one action, never a pass. Anyone may take income (+1, never
  stopped), foreign aid (+2, a Duke blocks it) or a coup (pay 7, a player
  loses a card, never stopped). Ten coins or more at the start of a turn:
  the turn must be a coup.
- **The characters**: Duke, tax (+3), blocks foreign aid. Assassin, pay 3,
  a player loses a card (the Contessa blocks it, the 3 stay spent).
  Captain, steal 2 (or the 1 there is); the Captain and the Ambassador (or
  the Inquisitor) block it. Ambassador, draw 2 from the court, keep as many
  as the hand held, return the rest. Inquisitor, draw 1 and swap one or not,
  or examine one of a player's cards (they pick which) and send it back to
  the court for another, or let it be.
- **Bluffing**: any character may be claimed, held or not. Anyone may
  challenge a claim («ما أصدّگ!»), the target or not. The card there: it is
  shown, goes back into the court for another, and the challenger loses a
  card. Not there: the claimer loses one and the action fails (an
  assassination's 3 coins come back). A block is a claim too and may be
  challenged. Two cards can go in one turn (the double danger: a bluffed
  Contessa caught, then the assassination itself).
- **Winning**: the last player with influence. With more games to win, the
  winner starts the next.

The page's own inconsistencies (its FAQ says a coup is forced at 7; its
two-player variant deal is unclear) are left out: 10 coins forces a coup,
and two players deal like everyone else, the starter on one coin.

### What the host picks in the lobby

| Setting | Choices |
| --- | --- |
| لحد كم نلعب؟ | one game · the first to win 2 · the first to win 3 |
| الشخصية الخامسة | السفير (the box's) · المحقّق (the newer edition's) |

### Scores for گعدة

`room.end({scores})`: games won × 100, plus where the player finished the
last game (the first out 0, the next 1, … those still in above them). گعدة
ranks them.

### The clock over Wi-Fi

A turn has 45 s (then income, or a coup at someone with 10 coins). The
others have 15 s to challenge or block (silence lets it go; the window
shuts at once when everyone who may answer has let it go). Giving up a card
20 s (the first card goes), an exchange 30 s (the hand kept), an
examination 20 s a step. A phone that has dropped out gets 5 s, and is
never waited on in a window. The next game of a round deals itself after
12 s, or at once on the host's «يلا الجاية».

## How a round runs

```
host's phone                         گعدة relay                 other phones
┌───────────────────────────┐   room.send(view, {to})   ┌──────────────────────┐
│ Table (lib/gathering)     │ ─────────────────────────▶│ its own two cards,   │
│  engine/ (pure rules)     │ ◀───────────────────────── │ everyone's purses    │
│  mailer: ≤ 20 frames/s    │  {k:'sync'|'act'}          │ {declare, challenge…}│
└───────────────────────────┘                            └──────────────────────┘
```

- Every phone is sent its own view: its own hand, an exchange's cards to
  the actor alone, an examined card to the Inquisitor alone. The court deck
  is a count. The manifest says `state: none`.
- Opened from the store, outside a room: the front door. «العب ويّا ربعك»
  (`room.create()`), «انضم لغرفة» (`room.join()`), a tournament (it seats
  two: both formats), and the rules. Outside the app (a plain browser),
  only the rules.
- The host ends the round («النتائج» once someone has won enough, or
  «إنهاء الجولة بالنتيجة الحالية» any time). A host's page reload resumes
  from localStorage; a host who leaves ends a round under way.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=P1` in two to six tabs plays one room across them; without `?dev`, the front door |
| `bun run build` | `tsc -b`, then the page into `dist/` (the manifest included) |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | every rule on hands dealt by hand, 600 whole rounds between bluffing bots (every card accounted for after every step), the host's table over a fake relay (no hand ever reaches another phone) |
| `bun run fonts` | re-download the self-hosted fonts into `src/fonts/` |

## Project structure

```
shared/data/            court (the deck, what each action costs, claims, who blocks it), names (Arabic)
shared/                 games, protocol (CoupView, CoupEvent…), random (crypto shuffles; tests stack them)
engine/games/coup       rules (the state, the deal, small steps), flow (losses, landing an action, turns, games), moves (one function a move, the clock), words (each event worded per phone), index (the engine)
src/
├── lib/gathering/      bridge, table (the host's room), mailer, wire, dev-bridge
├── lib/realtime/       the store the screens read (useRealtime / realtime.*)
├── lib/sound.ts        coins, a card, a stamp, the challenge's brass, a blade, the coup's drum, a fanfare, the bell (Web Audio)
├── features/intro/     the palace doors and the wax seal (the loading screen)
├── features/room/      the round's screens: front door, lobby, play, round over
├── features/coup/      the table: seats, the court, the claim, your hand, the keys, the summary card
│   └── fx/             the theatre: flying coins and cards, stamps, the blade, the flash, the shake
└── components/art/     the crown, the coin
art/emblems/            the six characters' emblems as handed over (data/emblems.ts is made from them)
art/icon.png            the store tile (art/icon.svg its source)
```

## The look

Its own, not the arcade's: a city-state's palace after midnight. Black
velvet under a chandelier's gold, a crimson glow at the floor, a faint
damask of diamonds over it all. Gold is the treasury, the crown and every
key a hand reaches for; crimson is the coup and every lie caught. Each
character keeps its emblem's own colours on a deep ground of the same hue,
in a gold-framed card; the backs are a gold lattice on black with the
crown. Titles, claims and stamps are in Lalezar, a revolution's poster
hand; everything else in IBM Plex Sans Arabic; COUP and the cards' Latin
names in Cinzel.

The loading screen is the palace's doors, sealed in red wax with the crown
and the six emblems turning round it: a tap breaks the seal and the doors
swing open. On the table, cards are dealt flying from the court; a claim
unrolls as a proclamation and is stamped across the hall («أنا الدوق»);
coins arc between purses and the treasury with «+3» rising off the purse;
«ما أصدّگ!» slams down and the table shakes, then «صادق!» or «كذّاب!»; a
lost card turns over in depth and the seat reddens (an assassination draws
a blade across it first); a coup flashes the hall red and jolts it; «منفي»
is stamped across a player out; the winner gets the crown and falling gold
leaf. A phone out of sight plays none of it: back on screen, the table is as
it is.
