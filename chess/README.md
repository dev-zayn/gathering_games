# كش ملك · Chess for گعدة

`arcade.chess`: chess by the rules, two players each on **their own phone** in one of
گعدة's rooms, one player against the computer, or two people passing one phone. Arabic
(RTL), mobile, portrait. Every piece and picture was drawn for this game as SVG.

## The rules

FIDE's laws of play: castling (not out of, through or into check), en passant, promotion to
any piece, check and mate. A draw by stalemate, threefold repetition (claimed for the players,
at once), fifty moves without a capture or a pawn move, insufficient material on both sides,
or agreement. The flag falling loses, unless the other side has nothing left to mate with
(then a draw). A phone gone from the room for a minute lets the other claim the game.

| Question the laws leave to the app | Decision |
| --- | --- |
| When the clocks start | after each side's first move, as on any online board |
| When a side's clock counts from | when every screen has shown the move before it (the host's `busyUntil`) |
| The increment | after every counted move |
| A draw offer | stands until the other answers or moves (a move turns it down); one at a time, from the second move |
| Repetition and fifty moves | the game ends at once, no claim needed |
| A take-back | against the computer (its reply and the move before it) or two on one phone (one move); also after a mate, never after a resignation or a flag |
| The computer and a draw offer | it accepts only when it is two pawns or more behind |
| A player gone | their clock runs; after a minute the other may claim the game |

### What the host picks

| Setting | Choices |
| --- | --- |
| الساعة | بلا · 3+2 · 5+3 · 10+5 (default) · 15+10 · 30 |
| منو يلعب بالأبيض؟ | أنا · قرعة (default) · الخصم |

Against the computer: أبو جاسم (easy), الأستاذ (medium), الصولي (hard), white, black or a
coin, and a clock. Take-backs and a hint (the computer's best move as an arrow) are there.

Scores for گعدة: a win 2, a draw 1 each, a loss 0. A round ended early scores nothing.

## How a round runs

The host's phone runs the pure engine (`lib/gathering/table.ts`), every phone is sent its own
view through the relay. Every change of the board is an event in `view.log`; **the screen
plays them one by one** (the slide, the knock, «كش!», the mate) and moves what it shows only
as each lands. A move made on this phone shows at once, before the host has answered. A host's
reload resumes from localStorage; a host who leaves ends a round under way (the kit's rule).
A game on one phone is saved as it goes («كمّل لعبتك»).

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in two tabs plays one room across them; `?dev&door` the front door as in گعدة (its room and tournament keys answer «cancelled»); without `?dev`, the front door outside the app |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the rules (perft), the computer, the engine and the wire |
| `bun scripts/render-icon.tsx` | the store icon `art/icon.png` and `public/favicon.svg` |
| `bun scripts/render-pieces.tsx` | a contact sheet of the pieces and props in `scripts/out/` |
