# طابو · Monopoly for گعدة

«طابو» is Iraqi for a title deed. `arcade.monopoly`: 2–8 players, each on **their own
phone** in one of گعدة's rooms, computer players in any free seat, or one player alone
against the computer. Arabic (RTL), mobile, portrait. The rules are the box's as
https://officialgamerules.org/game-rules/monopoly/ gives them; the prices, rents and
building costs are the classic title deeds; the places, tokens, cards and every picture
were made for this game. There is no third-party art: everything is SVG drawn here so
every part can move.

## The rules, and what the page left open

Followed as written: $1500 each, a token each, highest roll goes first, doubles roll
again and the third goes to jail, 200 passing GO (none on the way to jail), buy or a
mandatory auction from 10 with any bid above the last, the owner **must ask** for rent
before the next player rolls (the payer's own second roll after a double closes nothing), stations 25/50/100/200, utilities 4× or 10× the dice, even
building, four houses then a hotel, 32 houses and 12 hotels and an auction when several
want the last ones, buildings sold back at half, mortgage only with the whole group
cleared, trading at any time without loans or rent-free deals or buildings, jail by
paying 50, a card or three tries for doubles, bankruptcy to a player or the bank, and
the last one with money wins.

Where the page gives no number or says nothing:

| Question | Decision |
| --- | --- |
| Whole set, bare rent | doubles (none of the group mortgaged) |
| Income, luxury tax | 200, 100 |
| Mortgage, lifting it | half the price; lifting costs that plus 10%, rounded up |
| A mortgaged deed traded | no fee: the page mentions no interest anywhere else |
| A hotel sold | half its cost and four houses back; short of houses, it drops to what the supply can give |
| A shortage | a build opens an auction when ≤ 3 houses or ≤ 1 hotel are left and another player could build too |
| A bankrupt to a player | buildings sold at half, cash, deeds and cards pass; mortgaged stay mortgaged, no fee |
| A bankrupt to the bank | deeds auctioned one after another, unmortgaged |
| A roll that would close an unasked rent | held 6 s from when the landing has played, so a slow thumb gets its chance; never the payer's own roll, never the owner's |
| Several rents open at once (a double landing twice) | each stays open; one «اطلب الإيجار» collects every one owed to that owner |
| The rent's amount | frozen on landing |
| A bid | never above the bidder's cash, less what they owe |
| Money owed | not theirs to spend: a debtor builds, lifts a mortgage, bids or hands over cash in a trade only from what is left over |

The game's end: the platform ends a round at two hours (`ROOM_MAX_PLAY`), so without a
time limit the richest wins at 110 minutes, while there is still time to write the
results. The page's own words call a Free Parking pot and 400 for landing on GO house
rules, so they are off by default, switches in the lobby.

### What the host picks

| Setting | Choices |
| --- | --- |
| الإيجار | اطلبه بنفسك (the box's rule, default) · تلقائي |
| طول اللعبة | لآخر واحد · 30 · 60 · 90 minutes, then the richest wins |
| قواعد البيت | جيبة الگراج · انطلق بالضبط 400 · بداية سريعة (two free deeds each) |
| الحاسبة | computer players up to eight seats |

Scores for گعدة: `(place + 1) × 100000 + worth` capped, humans only.

## How a round runs

The host's phone runs the pure engine (`lib/gathering/table.ts`), every phone is sent
its own view through the relay, offers only to the two involved. Every change of the
table is an event in `view.log`; **the screen plays them one by one** (dice, hops, coins,
stamps) and moves what it shows only as each lands, so a token never lands before its
dice are thrown. The engine adds up each event's time (`shared/timing.ts`) and waits, so
no clock runs out while phones are still watching. A page that falls behind that clock
plays faster until it has caught up (never more than three times), a hidden page skips
the show. The dice are never hurried, and the sum shows under them once they stop. A host's reload resumes from localStorage; a host who leaves ends a
round under way (the kit's rule). A game against the computer is saved as it goes
(«كمّل لعبتك»).

A phone that can't keep up drops by itself to a lite show (no ambient loops, a lighter
board), the same game and the same theatre, and remembers it.

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | the dependencies (never `npm`) |
| `bun run dev` | Vite; `http://localhost:5173/?dev&name=علي` in two to eight tabs plays one room across them; `?dev&door` the front door as in گعدة (its room and tournament keys answer «cancelled»); without `?dev`, the front door outside the app and a game against the computer |
| `bun run build` | `tsc -b`, then the page into `dist/` |
| `bun run lint` | ESLint (strict, type-checked) |
| `bun run test` | every rule by hand, hundreds of whole games between the brains, random keys, the host's table |
| `bun run fonts` | re-download the self-hosted fonts |

## The look

The Ishtar Gate at night, a toy city on a table, old dinar notes. See `DESIGN.md`.
`art/icon.png` is the store tile, `art/poster.png` the share picture.
