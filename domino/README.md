# الدومينو · Dominoes, for گعدة

`arcade.domino`: classic double-six dominoes. Two to four players; match a number on an
open end of the chain, draw from the boneyard (or knock) when nothing fits, and be first
to lay your last tile: you score the pips left in the other hands. First to the target
wins the match. Each on their own phone in a room (the computer can take the free seats),
or on one phone: against the computer (سهل، متوسط، صعب) or with friends passing it round.
Four can play as two teams. Arabic (RTL, neutral Arabic), mobile, portrait. A courtyard
at night in our own art: ivory tiles on a dark terrazzo table under a string of bulbs.

**`RULES.md` is every rule.** `DESIGN.md` is the look and the moving parts.

## What the host picks

| Setting | Choices |
| --- | --- |
| مهلة الدور | 20 ثانية · 45 ثانية (default) · بلا مهلة |
| الكمبيوتر في المقاعد الفارغة | none (default) up to the free seats, and its level |
| نوع اللعب | سحب (draw, default) · بلوك (block) |
| الفوز عند | جولة واحدة · 50 · 100 (default) · 150 |
| فريقان | off (default); shown when four will sit |

On one phone: how many (2 to 4), against the computer or friends, the computer's level,
the house rules. Scores for گعدة: each person's match points, ranked (partners share
theirs). A win against the computer is counted on this phone, per level, and the front
door says so. No score board on the platform.

## How a match runs

The host's phone runs the pure engine (`lib/gathering/table.ts`); every phone is sent its
own view through the relay, with its own hand only: the others' tiles are taken out of the
hands and out of its copy of the log. Every change is an event in `view.log`; the screen
plays them one by one (the deal a tile at a time, a tile flying from its player's side
onto the chain, a draw, a knock, the round's banner) and moves the table only as each
lands. A host's reload resumes from localStorage; a game on one phone is saved as it goes.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in two tabs plays one room across them; `?dev&door` the front door as in گعدة; without `?dev`, the front door outside the app; dev builds have `window.__autoMove()` (`lib/dev-hooks.ts`) |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the rules, the chain's layout, whole matches through the engine, the computer's three levels |
| `bun run fonts` | the self-hosted fonts again (`scripts/selfhost-fonts.mjs`) |
| `bun scripts/render-icon.tsx` | the store icon `art/icon.png` and `public/favicon.svg` |
