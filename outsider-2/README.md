# برا السالفة (2) for گعدة

`arcade.outsider-2`: 3–12 players, each on **their own phone** in one of گعدة's
rooms. Everyone's card holds the same secret word except one player's, which
says «إنت برا السالفة». They ask each other questions round the circle, vote on
who doesn't know the word, and that player then tries to guess it from eight
choices. Arabic (RTL), mobile, portrait.

This is the game rebuilt from nothing on طابو's (`../monopoly`) architecture:
the host's table plays every change as an event in a log, and each phone plays
the log as a show (a card dealt to every seat, a finger flying for each vote,
the mask going on), so every phone sees each moment as it happens. Its pictures
were all drawn for it as SVG. The first version, `../outsider`, is left as it
was, art and all; nothing is shared with it.

## The rules, and the choices

| Question | Decision |
| --- | --- |
| The questions | A circle in the order of play: each asks the next. A second time round (if picked), each asks the one two seats on |
| Out loud or typed | Picked by the host: «بالحچي» (in one place or on a call: the phones call the turns, the asker taps when it's asked) or «بالكتابة» (the question and the answer typed, on every phone) |
| Typing the word | An insider can't type the word or the nickname's meaning (spelt loosely: ة/ه, أ/ا, گ/ك…). The outsider is never stopped, so the check gives nothing away |
| The vote | Secret, changeable until it closes. The most votes is the pick; a tie goes to a runoff between the tied; a second tie, or no votes, lets the outsider go |
| The last guess | Always, caught or not, from eight words of the category |
| Points | An insider whose last vote was for the outsider: 1. The outsider: 2 for getting away, 1 for the word |
| Hands | 1, 3, 5, or «كل واحد مرة» (everyone outside the talk once). Nobody is outside twice before everyone has been |
| Who's outside | Never told to anyone (not in the log, not to the host's page's other phones) until the vote is counted |
| A phone that drops | Its turn goes by after 6 s; it can't hold up the look or the vote. The outsider gone 30 s: the hand doesn't count |
| A player who comes in | Watches the hand under way, dealt into the next one |
| Clocks | 45 s to look at the card, 45 s a question out loud (60 to type it, 45 to answer), 60 s to vote (35 the runoff), 30 s to guess, 14 s on the result |

Scores for گعدة: each player's points.

## How a round runs

The host's phone runs the pure engine (`lib/gathering/table.ts`) and sends every
phone its own view through the relay; the word reaches only the insiders'
phones, in `card`. Every change of the table is an event in `view.log`; **the
screen plays them one by one** and moves what it shows only as each lands. The
engine adds up each event's time (`shared/timing.ts`) and starts its clocks after
it, so no clock runs out while phones are still watching. A long queue speeds
up, a hidden page skips the show. A host's reload resumes from localStorage; a
host who leaves ends a round under way (the kit's rule).

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in three to twelve tabs plays one room across them; `?dev&door` the front door as in گعدة (its room and tournament keys answer «cancelled»); without `?dev`, the front door outside the app |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | the rules by hand, two hundred random games with every screen replayed at every step, the host's table |
| `bun run fonts` | re-download the self-hosted fonts |
| `bun run art` | redraw `art/icon.svg` and `art/poster.svg` from the components |

## The look

An afternoon گعدة in a Baghdadi living room, cut out of paper. See `DESIGN.md`.
`art/icon.png` is the store tile, `art/poster.png` the share picture.
