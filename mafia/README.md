# المافيا · NIGHT CITY

A party game for گعدة (`arcade.mafia`), 5–16 players, every one on
**their own phone** in one of گعدة's rooms, the phone buzzing when it's their
turn. Arabic-first (RTL), mobile-only. Ported from a standalone web app that ran
its own Bun game server; here گعدة owns the room and the host's phone runs the
game. One of the five arcade games, each a project of its own in
`gathering_games/`.

Private roles (mafiosi see each other). Night: every living phone picks — townsfolk a decoy — so nobody reads roles from who's busy. Dawn report, secret day vote, role revealed, until one side wins. Your card can be looked at again any time (the eye on the bar); the detective keeps a notebook of every answer, and gets the night's answer at dawn too.

## How a round runs

```
host's phone                         گعدة relay                 other phones
┌───────────────────────────┐   room.send(view, {to})   ┌──────────────────────┐
│ Table (lib/gathering)     │ ─────────────────────────▶│ draws its own view   │
│  engine/ (pure rules)     │ ◀───────────────────────── │ {k:'sync'|'act'}     │
│  mailer: ≤ 20 frames/s    │                            └──────────────────────┘
└───────────────────────────┘
```

- Opened from the store, outside a room, the game greets the signed-in player
  and offers «العب ويا ربعك» (`room.create()`) and «انضم لغرفة»
  (`room.join()`); the room's lobby then takes the game's place.
- گعدة opens the game on every phone when the host starts a round. The
  host's page sets the game up (its own options), deals, and sends each phone
  **its own** `RoomView`: secrets never travel to a phone they are not for,
  and nothing goes in the room's shared state.
- The engine is the old server's, unchanged: `options → start → act →
  settle → view`, plus `scores` for گعدة's results.
- The host ends the round («النتائج» / «إنهاء الجولة»): `room.end({scores})`.
  گعدة ranks them, shows them in the room's lobby, and «العب مرة ثانية»
  opens a fresh page for the next round in the same room.
- A guest's page asks the host for its view until it comes, and again after
  a reconnect. A host's page reload resumes the round from localStorage; a
  host who leaves the room ends a round under way.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; open `http://localhost:5173/?dev&name=P1` in several tabs to play one room across them |
| `bun run build` | `tsc -b`, then the page into `dist/` (the manifest included) |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | whole rounds against the host's table over a fake relay |
| `bun run fonts` | re-download the self-hosted fonts into `src/fonts/` |
| `bun scripts/render-icon.tsx` | draw `public/favicon.svg` and `art/icon.png` (the store's tile) from the game's art |

## Project structure

```
engine/                 the rules, run on the host's phone
├── engine.ts           the engine contract + helpers
└── games/              mafia
shared/                 the view, the options, the game's data
src/
├── lib/gathering/      bridge, table (the host's room), mailer, wire, dev-bridge
├── lib/realtime/       the store the screens read (useRealtime / realtime.*)
├── features/room/      the round's screen: front door, setup, play, round over
├── features/door/      the front door's parts and its sheets
├── features/intro/     the title screen
└── features/mafia/     the art, the cards, the room's setup and a screen a phase
public/.well-known/     the manifest, copied into dist/
test/                   table.test.ts
art/                    the store's icon (drawn by scripts/render-icon.tsx)
```

## The look

Night City: a noir city in the rain, the old gangster films drawn flat.
Newsprint and manila folders in the lamplight, an amber streetlamp for every
key, the mafia's red neon, a role card drawn for each role and a mugshot for
each player. The morning's news comes as the city's paper spinning in, the
verdict as a stamped case file. Rakkas for the big words, IBM Plex Sans Arabic
for sentences. DESIGN.md has the whole of it.
