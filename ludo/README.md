# لودو · Ludo, for گعدة

`arcade.ludo`: the classic race game. Two to four players, a colour each, four pawns in
each yard; roll the die, bring a pawn out on a six, race it clockwise round the cross and
up your colour's column to the centre, and send home any pawn you land on (but on a star
or a start square). First with all four home wins. Each on their own phone in a room (the
computer can take the free seats), or on one phone: against the computer (سهل، متوسط،
صعب) or with friends passing it round. Arabic (RTL, neutral Arabic), mobile, portrait.
The classic board in our own art: no other Ludo app's board, pawns or name.

**`RULES.md` is every rule.**

## What the host picks

| Setting | Choices |
| --- | --- |
| مهلة الدور | 15 ثانية · 30 ثانية (default) · بلا مهلة |
| الكمبيوتر في المقاعد الفارغة | none (default) up to the free seats, and its level |
| قواعد البيت | الضرب يمنح رمية (on) · الوصول يمنح رمية (on) · الحواجز (off) · حتى آخر لاعب (off) |

On one phone: how many (2 to 4), against the computer or friends, the computer's level,
this phone's colour, the house rules. Scores for گعدة: places, people only, the score the
pawns home. A win against the computer sends its turns (fewer is better) to the app's
`fast` board and keeps this phone's best.

## How a round runs

The host's phone runs the pure engine (`lib/gathering/table.ts`); every phone is sent its
view through the relay (nothing in Ludo is hidden). Every change is an event in
`view.log`; the screen plays them one by one (the die tumbles on its seat's plate, a pawn
hops square by square, a captured pawn glides home) and moves the board only as each
lands. A host's reload resumes from localStorage; a game on one phone is saved as it goes.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in two tabs plays one room across them; `?dev&door` the front door as in گعدة; without `?dev`, the front door outside the app; dev builds have `window.__autoMove()` (`lib/dev-hooks.ts`) |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the board, the rules, whole games through the engine, the computer's three levels |
| `bun run fonts` | the self-hosted fonts again (`scripts/selfhost-fonts.mjs`) |
| `bun scripts/render-icon.tsx` | the store icon `art/icon.png` and `public/favicon.svg` |
