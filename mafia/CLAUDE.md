# CLAUDE.md

المافيا · NIGHT CITY (`arcade.mafia`): one party game, its own mini app in
گعدة, 5–16 players, each on their own phone. Ported from a standalone
web app with its own Bun game server; here the room is گعدة's and the host's
phone runs the game. React 19 + Vite 8 + Tailwind v4 + shadcn (radix-nova,
RTL). Arabic, RTL, mobile-only. Its look is its own, NOT the arcade's: a noir
city at night in the rain, newsprint and manila files, the role cards and the
players' mugshots drawn for it (since 2026-11-28). See README.md, and
**`DESIGN.md` for the look, the art, the screens and the rules of the code**.

It is a project of its own: nothing here imports from another game, the
platform (`../../gathering`) or the app (`../../gathering_app`). The kit it
shares with the other arcade games (`components/`, `lib/gathering/`, the look
in `index.css`, the engine contract) is a copy cut down to what this game uses; a
fix to the kit lands in each game that has it.

## Checks

`bun run build` (`tsc -b`, then `vite build` into `dist/`), `bun run lint` and
`bun run test` (whole rounds against the host's table over a fake relay) must
all be clean. Never `npm` — the lockfile is `bun.lock`.

## Serving

`dist/` is the game: `index.html`, one script, one stylesheet, the fonts, the favicon
and the manifest `dist/.well-known/gathering-game.json` (its source is
`public/.well-known/`; whoever serves it fills in `${PUBLIC_URL}`). On the
laptop the platform's fixtures server serves `../` (`gathering_games`) and
answers `/mafia/` from this folder's `dist/`, so build before opening it in the
app. The registry lists it as `arcade.mafia`.

## The game's parts

`shared/games.ts` (the id and the player limits, in step with the manifest's
`room.players`) → `shared/protocol.ts` (the `RoomView` and this game's view
and options) → `shared/data/mafia-roles.ts` (the roles and how many mafiosi a table gets) → `engine/games/mafia.ts` (the engine: validate
every action, never put another player's secret in `view`, return `yourTurn`
whenever the game waits on that player — that's what fires the turn alert —
and `scores` for گعدة's results; registered in `engine/games/index.ts`) →
`test/table.test.ts` → `src/features/mafia/`: `art/` (the role portraits, the
mugshots and their looks in `data/suspect-looks.ts`, the card back, the city),
`cards/` (`RoleCard`, `FlipCard`, `Mugshot`), `lobby/` (`MafiaLobby`,
`RolePicker`, `CastLine`, `MafiaRules`), `play/` (`MafiaRoom`, `Scene`,
`PlayBar`, `RolePeek`, and a folder a phase: `reveal/`, `pick/`, `news/`,
`over/`), `lib/seats.ts` (a seat's look by id or name), `mafia-store.ts` →
`src/features/door/` (the front door's parts and its sheets) →
`src/features/intro/` (the title screen) →
`features/room/components/FrontDoor|GameLobby|GamePlay|RoomScreen` (where the
room's screens hand over to the game) → the manifest in `public/.well-known/`.
`public/favicon.svg` and `art/icon.png` (the store's tile) are drawn by `bun
scripts/render-icon.tsx` from the art components.

## Components

- One component per `.tsx`, named like the file, named export, ≤ 200 lines.
  Hooks: one per file, ≤ 120 lines. Pure helpers → `lib/`, tables → `data/`.
- shadcn first (`bunx shadcn add <name>` for one `components/ui` doesn't
  have yet): `Button`, `Badge`, `Card`, `Sheet`, `Toggle`/`ToggleGroup`,
  `RadioGroup`, `Tabs`, `Checkbox`, `Input`, `Skeleton`… Never a `div` with
  `onClick`. A new look used twice = a new `cva` variant in `components/ui`.
- Radix groups need the `DirectionProvider` in `main.tsx` — without it they
  render `dir="ltr"` and reverse inside the Arabic page.
- Icons: lucide only (`MaterialGlyph` is product illustration, not UI icons).
  Icon-only buttons get an Arabic `aria-label`; tap targets ≥ 44px.
- Copy: Arabic inline, light Iraqi dialect (شنو، منو، انطي).

## Styling

- Tokens only (`src/index.css` `@theme`; DESIGN.md lists them): `text-13`,
  `bg-night`, `newsprint`, `text-chalk`, `bg-lamp`, `text-blood`, `bg-manila`,
  `rounded-paper`, `shadow-paper`, `shadow-edge-lamp-deep`, `neon-blood`,
  `city-ground`… No arbitrary values
  (`text-[13px]`, `bg-[#…]`); bracket syntax only for selectors (`data-[state=on]:`).
  Spacing-scale multiples (`h-13.5`, `w-51`) are fine.
- Semantic colours only; no raw palette (`stone-500`) or hex in components. The
  SVG art takes its raw colours from `features/mafia/art/palette.ts` (and the
  mugshots' from `data/suspect-looks.ts`), in step with the tokens.
- Logical properties (`ps-` `pe-` `ms-` `me-` `start-` `end-`), never `pl-`/`left-`.
- `cn()` for conditional classes; `style={{}}` only for runtime values
  (animation delays by index, CSS-var handoffs).

## Motion

Transform/opacity only. Loops and entrances → CSS keyframes in `@theme`
(`animate-pop`, `animate-slap`, `animate-stamp`, `animate-spin-in`,
`animate-flicker`, `animate-rain`, `animate-float`…). Interaction physics and
the card's flip → framer `m.*` (never `motion.*`) under `<LazyMotion>`.
Nothing animates inside an SVG (on Android even a paused one makes a layer).

## State & realtime

- One page is one round of one room (gathering_app/docs/GAME_BRIDGE.md). The
  room — code, members, start, results — is گعدة's; `lib/gathering/bridge.ts`
  types the calls the game makes, `lib/miniapp.ts` the haptics.
- The host's page runs the game: `lib/gathering/table.ts` (the old server's
  room, one round) over the engine in `engine/`. Other pages send it
  `{k: 'sync' | 'act'}` and draw the `RoomView` it sends back to them alone
  (`room.send(…, {to})`, `lib/gathering/wire.ts`). Never put a secret in a
  message to the whole room, and never in the room's state blob (every phone
  receives it): the manifest says `state: none`.
- The host's outbox (`mailer.ts`) keeps under the relay's 30 frames a second,
  one pending view per phone, the newest winning.
- The host ends the round with `realtime.finish()` → `room.end({scores})`
  (the engine's `scores`); گعدة ranks them and plays the next round in a
  fresh page. Never a "new game" inside a page.
- A host who leaves takes the game with them: a game not yet begun moves to
  the new host, one under way ends the round. A host's page reload resumes
  from localStorage (`arcade.table.<room>.<round>`).
- Timers are host epoch deadlines (`endsAt`); clients correct with
  `clockOffset`. The host's `wake` ends the turn, not the phone.
- Local-only state (this game's host setup) lives in a
  `createPersistedStore` store, `mafia-store` (the special roles the host deals); keys in
  `constants/storage.ts`.
- Opened on its own (no room), the game shows its front door
  (`features/room/components/FrontDoor.tsx`, DESIGN.md "Screen"): a title
  screen on one screen with no scroll, under `TitleScreen` until tapped. The
  signed-in player from `player.me()` (گعدة's session: a game never signs
  anyone in) in its hello; «العب ويّا ربعك» opens `FriendsSheet` («سوّي غرفة»
  → `room.create({visibility})`, «انضم لغرفة بكود» → `room.join()`, the app's
  Join sheet for this game; refusals in words,
  `features/room/data/room-words.ts`, through `use-entry`; `cancelled` says
  nothing). The app then puts the room's lobby in the page's place. «الأدوار»
  opens `RolesSheet`, the same `RolePicker` the room's setup shows, backed by
  the persisted store: what is picked at the door is what this phone deals
  with when it hosts. Outside گعدة the big key is the rules.
- Tournaments (`../../gathering/docs/TOURNAMENTS.md`): in an app that has
  them (`snapshot.tournaments`: the bridge's `tournament` is there), the
  front door also offers a league of this game (`TournamentSheet`: «سوّي
  دوري» → `tournament.create({format: 'league'})` — the game seats too many
  for a knockout's duels — «انضم لبطولة بكود» → `tournament.join()`; refusals
  in words, `features/room/data/tournament-words.ts`). The tournament's page
  then takes the page's place. In a match room (`room.current().tournament`,
  `snapshot.match`) `MatchBanner` sits over the room's lobby and the round's
  end: the round of the league (or the stage), the leader and this phone's
  points, «البطولة» → `tournament.open()`; in play, `MatchKey` on the bar does
  the same. Each round is counted by the app as it closes, so the store reads
  the match again 1.5 s after `ended`.
- The detective's answer (`check`) reaches their phone through the night and
  the dawn after it (the night ends the moment the last phone picks, which may
  be theirs), and `notes` keeps every answer for their card's peek; both are
  on the detective's phone only. When a side wins, the game ends at once, so
  `over.last` says what decided it (that night's killing or that vote).
- In a plain browser, `?dev&name=…` in several tabs (or frames of one page:
  the stand-in keeps a player per name) plays one room across them
  (`lib/gathering/dev-bridge.ts`): `bun run dev`. `?dev&door` opens the front
  door as in گعدة (its room keys answer `in_room`).
