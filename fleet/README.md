# معركة الأساطيل · Battle of the Fleets, for گعدة

`arcade.fleet`: two hidden fleets on a 9×9 grid, shots called by coordinate. Each side
lays out five crafts in secret (a battleship, an attack plane, a spy plane, a fighter, a
tank), then they take turns firing at the other's waters until one fleet is sunk. The
**classic** battle is one shot a turn; the **advanced** is three attacks a turn, one of
which may be a special weapon (a missile salvo, an air raid, an artillery blast, a radar
scan). Two players each on their own phone in a room, or one against the computer (three
officers: الملازم، الرائد، الأدميرال). Arabic (RTL, neutral Arabic), mobile, portrait. Its
own game in a well-known genre: none of another game's names, art, layouts or look.

**`RULES.md` is every rule.**

## What the host picks

| Setting | Choices |
| --- | --- |
| نوع المعركة | كلاسيكية (default) · متقدمة |
| من يطلق أولًا؟ | أنا · قرعة (default) · الخصم |

Against the computer: its officer and the kind of battle. Scores for گعدة: a win 1, a loss
0. A classic win against the computer sends its attacks (fewer is better) to the app's
`classic` board and keeps this phone's best.

## How a round runs

The host's phone runs the pure engine (`lib/gathering/table.ts`); every phone is sent its
own view through the relay, and **a fleet only ever goes to its own phone** (the other
learns only what its attacks find; the whole fleet is shown at the end). Every change is
an event in `view.log`; the screen plays them one by one (missiles fly, a blast or a
splash lands, a sinking is announced) and moves the grids only as each lands. A host's
reload resumes from localStorage; a battle against the computer is saved as it goes.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in two tabs plays one room across them; `?dev&door` the front door as in گعدة; without `?dev`, the front door outside the app; dev builds have `window.__autoMove()` (`lib/dev-hooks.ts`) |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the rules, the computer's three officers over many battles, the engine |
| `bun scripts/render-art.tsx` | a contact sheet of all the art in `scripts/out/` |
| `bun scripts/render-icon.tsx` | the store icon `art/icon.png` and `public/favicon.svg` |
| `bun scripts/check-art.tsx` | renders every drawing and flags a broken path (NaN) |
