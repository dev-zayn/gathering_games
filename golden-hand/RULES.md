# اليد الذهبية: the rules

Every rule of a run, with its numbers. `shared/run/` implements this file; when the
two disagree, this file decides, and when it is wrong it is fixed here first. The
types are `shared/run/types.ts`. Arabic in «» is what the screen says, in neutral
Arabic (this game does not use the arcade's Iraqi wording).

## The idea

A run («سهرة», an evening at the club) is one player climbing the eight floors of a
1920s card club with a deck of 52 cards. Each floor has three tables: two ordinary
ones and the floor's dealer, who plays by a house rule. A table (in the code, a
**trial**) asks for a number of points; the player has a few **plays** (up to 5 cards,
scored as a poker hand) and a few **discards** to reach it. Between tables the player
spends chips («فيش», in the code `money`) in the shop on **charms** («أوسمة», gold
medals that change how hands score), **tickets** («تذاكر», a hand's level up) and
**tricks** («خدع», change cards). Beat the last floor's dealer and the run is won; run
out of plays short of a target and it is lost.

## Cards

- 52 cards: 4 suits × 13 ranks. Suits `heart` «قلب», `diamond` «ديناري», `club`
  «سباتي», `spade` «بستوني». Ranks 2–10, J (11) «ولد», Q (12) «ملكة», K (13) «ملك»,
  A (14) «آس».
- The starting deck's ids are 1–52: suit order `heart, diamond, club, spade`, rank 2→A
  in each (`heart 2` is 1, `heart A` is 13, `diamond 2` is 14 …). New cards take
  `nextCardId`.
- A card's **value** (points when it scores): 2–10 their number, J Q K 10, A 11.
- A **finish** (from a trick), applied when the card scores, after its value:
  - `gloss` «لامع» (emerald enamel): +4 mult.
  - `engraved` «محفور»: +35 points.
  - `golden` «مذهّب»: +2 chips.

## Hands

From the played cards (1 to 5) the best of these, strongest first. The **scoring
cards** are the ones that make the hand; the rest of what was played scores nothing.

| Type | «» | Made of | Scoring cards | Base points × mult | Per level |
| --- | --- | --- | --- | --- | --- |
| `five` | خماسية | five of one rank | all 5 | 130 × 11 | +40 / +3 |
| `straightFlush` | متتالية ملوّنة | a straight in one suit | all 5 | 110 × 8 | +40 / +4 |
| `four` | رباعية | four of one rank | the 4 | 70 × 6 | +32 / +3 |
| `fullHouse` | البيت الكامل | three of a rank and two of another | all 5 | 48 × 4 | +26 / +2 |
| `flush` | لون واحد | five of one suit | all 5 | 40 × 4 | +20 / +2 |
| `straight` | متتالية | five ranks in a row | all 5 | 36 × 4 | +28 / +2 |
| `three` | ثلاثية | three of one rank | the 3 | 32 × 3 | +22 / +2 |
| `twoPair` | زوجان | two pairs | the 4 | 24 × 2 | +18 / +1 |
| `pair` | زوج | two of one rank | the 2 | 12 × 2 | +12 / +1 |
| `high` | أعلى ورقة | anything else | the highest one | 6 × 1 | +8 / +1 |

- A straight is five different consecutive ranks. The ace is high (10 J Q K A) or low
  (A 2 3 4 5), never both (Q K A 2 3 is no straight).
- Five of a rank needs a copied card (the copy trick); five of a rank in one suit is a
  `five`.
- A hand's **level** starts at 1. Base at level n = base + (n − 1) × per level.
- `high`: the single highest card; an ace is highest.
- A **silenced** card (a dealer's house rule) still makes the hand, but scores nothing:
  no value, no finish, no charm answers it.

## Scoring a play

In this order, every beat a `ScoreStep` with the running points and mult after it:

1. `hand`: the hand's base points and mult at its level.
2. Each scoring card, **in the order played** (the order of `cards` in the action):
   - silenced: a `card` step with `silenced`, nothing added, nothing else for it.
   - its value to points (`card` step), then its finish (`finish` step), then each
     charm that answers a card, in the charms' order (`charm` steps with `card`).
   - The mirror charm: the first scoring card that is not silenced does all of this a
     second time (`card` with `again`, its finish and its charms again).
3. Each charm that answers the hand, in the charms' order (`charm` steps).
4. score = floor(points × mult). Mult may be fractional (×1.5); show it with at most
   one decimal.

A charm put to sleep by the hypnotist does nothing. `add.times` multiplies the mult
(×3: mult = mult × 3); `add.mult` adds to it; `add.points` to the points; `add.money`
goes to the player's chips at once.

## Charms

At most **5** owned. Their order is the order they speak; the player can rearrange
them (`arrange`). Sold for floor(price ÷ 2), at least 1. No two of the same charm: the
shop never offers one the player owns.

**Contains** means the played cards contain that shape, whatever the hand was called:
a full house contains a pair, two pairs and a three; a four contains a pair and a
three; a five contains a pair, a three and a four; a straight flush contains a
straight and a flush. (`twoPair` is contained by two pair and full house only.)

| id | «name» | Rarity | Price | When | Effect |
| --- | --- | --- | --- | --- | --- |
| `watch` | ساعة الجيب | common | 4 | hand | +4 mult |
| `tophat` | القبعة العالية | common | 4 | hand | +50 points |
| `rose` | الوردة الحمراء | common | 5 | card | a scoring `heart`: +12 points, +2 mult |
| `ring` | الخاتم الماسي | common | 5 | card | a scoring `diamond`: same |
| `clover` | ورقة النفل | common | 5 | card | a scoring `club`: same |
| `feather` | الريشة السوداء | common | 5 | card | a scoring `spade`: same |
| `twins` | التوأمان | common | 4 | hand | contains a pair: +8 mult |
| `dancers` | الثنائي الراقص | common | 5 | hand | contains two pair: +60 points, +6 mult |
| `change` | الفكّة | common | 5 | card | a scoring 2, 3, 4 or 5: +4 mult |
| `portrait` | إطار الصورة | common | 5 | card | a scoring J, Q or K: +25 points |
| `wallet` | المحفظة | common | 5 | end | +4 chips in a table's pay |
| `tip` | البقشيش | common | 4 | discard | +1 chip per discard |
| `fireplace` | المدفأة | common | 5 | hand, grows | +grow points; each card discarded: grow +3 |
| `bell` | جرس الافتتاح | common | 5 | hand | the table's first play: +12 mult |
| `glove` | القفاز الأبيض | common | 5 | hand | +2 mult per card left in the hand (after the play, before the draw) |
| `trio` | الثلاثي الموسيقي | uncommon | 6 | hand | contains a three: +14 mult |
| `staircase` | الدرج | uncommon | 6 | hand | contains a straight: +100 points, +8 mult |
| `peacock` | الطاووس | uncommon | 6 | hand | contains a flush: +14 mult |
| `orchid` | الأوركيد | uncommon | 6 | hand, grows | +grow mult; each play of exactly 5 cards: grow +1 (before it speaks) |
| `die` | حجر النرد | uncommon | 6 | hand | the scoring cards' values (not silenced) add up to a multiple of 6: ×2 |
| `jewel` | القلب الماسي | uncommon | 7 | hand | the scoring cards (not silenced) hold a `heart` and a `diamond`: ×2 |
| `wheel` | عجلة الحظ | uncommon | 6 | hand | one chance in 3: ×3 |
| `safe` | الخزنة | uncommon | 6 | hand | +1 mult per 3 chips held |
| `pocket` | الجيب السري | uncommon | 6 | always | hand size +1 |
| `waiter` | النادل | uncommon | 6 | always | +1 discard per table |
| `mirror` | المرآة | uncommon | 7 | card | the first scoring card scores twice |
| `hourglass` | الساعة الرملية | rare | 8 | always | +1 play per table |
| `trophy` | الكأس الذهبية | rare | 8 | hand | 5 cards played and all 5 score (none silenced): ×3 |
| `eagle` | النسر الذهبي | rare | 9 | hand, grows | ×(1.5 + grow); each dealer beaten while owned: grow +0.5 |
| `crown` | التاج | rare | 9 | card | a scoring Q or K: ×1.5 |
| `serpent` | سوار الأفعى | rare | 8 | hand, always | ×3; and one discard fewer per table |
| `curtain` | الستارة الأخيرة | rare | 8 | hand | the table's last play (no plays left after it): ×3 |

The Arabic words each charm shows are in `shared/run/data/charms.ts`.

- "always" charms change the table's numbers when it starts (hand size, plays,
  discards). Bought or sold mid-table, they change nothing until the next table.
- A growing charm's `grow` starts at 0 and is kept when it moves; sold, it is lost.
  Each growth is a `grow` event.
- `wheel` rolls with the run's luck (below): a roll in [0, 3), ×3 on 0.

## Items: tickets and tricks

At most **2** held. Used with `use`; sold for 1 chip. A ticket or the jackpot can be
used in the shop or at a table; a trick that changes cards needs a table (the cards
are chosen from the hand, `cards` in the action, 1 up to its count).

**Tickets**, price 3: the hand's level +1. `ticket:<hand>` for each of the ten hands,
named «تذكرة» + the hand («تذكرة الزوج»).

**Tricks**, price 3 (the jackpot 4):

| id | «name» | Cards | Effect |
| --- | --- | --- | --- |
| `trick:heart` `trick:diamond` `trick:club` `trick:spade` | خدعة القلب / الديناري / السباتي / البستوني | 1–3 | they take that suit |
| `trick:rise` | خدعة الصعود | 1–2 | rank +1 (an ace stays an ace; all aces: refused) |
| `trick:vanish` | خدعة الإخفاء | 1–2 | gone from the hand and the deck |
| `trick:copy` | خدعة النسخ | 1 | a copy (same rank, suit, finish, a new id) joins the deck and the hand |
| `trick:gloss` | خدعة اللمعان | 1–2 | gloss |
| `trick:engrave` | خدعة الحفر | 1–2 | engraved |
| `trick:gild` | خدعة الذهب | 1 | golden |
| `trick:jackpot` | الجائزة الكبرى | 0 | +8 chips |

A card's change keeps its id and its place in the hand. A `use` event carries the
changed cards as they now are, the removed ids, and the chips or level gained.

## The climb: floors and tables

The eight floors, in order:

| Floor | «name» | Base target |
| --- | --- | --- |
| 1 | الردهة | 250 |
| 2 | قاعة المرايا | 700 |
| 3 | صالة الجاز | 1,800 |
| 4 | المكتبة | 4,500 |
| 5 | قاعة الكريستال | 10,000 |
| 6 | الشرفة | 19,000 |
| 7 | الجناح الملكي | 33,000 |
| 8 | الطابق الذهبي | 52,000 |

Past 8 (a solo run gone on): floor n's base is 52,000 × 1.7^(n − 8), its name «الطابق
n». A room's shorter race (3 or 5 floors) uses floors 1–3 or 1–5 with these targets.

Each floor's tables: 0 «الطاولة الأولى» (base × 1), 1 «الطاولة الثانية» (base × 1.5),
2 the dealer's (base × 2; the tycoon × 3). A target is rounded to a tidy number: to 10
under 1,000, to 50 under 10,000, to 500 under 100,000, then to 5,000.

## A table

- Start (`fight`): hand size 8, plays 4, discards 3, each changed by the "always"
  charms and the dealer. Never below: hand size 1, plays 1, discards 0. `total` 0,
  `played` 0. The draw pile is the whole deck shuffled (seeded, below); the hand is
  drawn from its top; a `deal` event.
- `play`: 1–5 cards from the hand, none twice. Scored (above); the score adds to
  `total`; plays −1; `played` +1; the cards go to `spent`. Then the hand refills from
  the draw pile to the hand size (`draw` event, only when at least one card came).
  - `total` ≥ `target`: the table is won (below), even with plays left.
  - Otherwise, no plays left: the run is lost (`lost` event, stage `lost`).
- `discard`: 1–5 cards, only with discards left. Discards −1; cards to `spent`; charms
  that answer a discard (`tip`, `fireplace`); refill (`draw`).
- `order`: the hand rearranged; the same ids, any order.
- The draw pile may run dry: the hand stays smaller.
- A play or a discard is at most 5 cards, each in the hand now.

## Won: the pay, the shop, the climb on

- Won (`cleared` event): `rewards` computed, stage `cashout`. The dealer beaten:
  `dealersBeaten` +1, and the eagle grows. `stats.cleared` +1.
  - the table's pay: 3 (first), 4 (second), 5 (the dealer's);
  - plays: +1 per play left;
  - interest: +1 per 5 chips held (before these), at most 4;
  - charms: the wallet's 4.
- `collect`: chips += rewards.total. The last floor's dealer beaten (floor =
  `floors`): stage `won` (`won` event). Otherwise stage `shop` with fresh goods.
- The shop: 2 stalls. Each stall: a charm 60%, a ticket 25%, a trick 15%. A charm's
  rarity: common 70%, uncommon 25%, rare 5%; never one owned or in the other stall (if
  none is left of a rarity, another rarity). The two stalls never offer the same
  ticket or trick.
  - `buy`: price ≤ chips, room for it (5 charms, 2 items); the stall empties.
  - `reroll`: 4 chips, +1 for each reroll before it this visit; both stalls new.
  - `sell`, `use` (a ticket, the jackpot), `arrange` as anywhere.
  - `leave`: on to the next table: trial +1, or the next floor's table 0. Stage `map`.
- `map`: the table ahead. Tables 0 and 1 may be slipped past with `skip`: the `gift`
  shown is taken (`skip` event) and the next table's map follows; no pay, no shop.
  The dealer's table cannot be skipped. Gifts (seeded, below): 50% chips (+6), 25% a
  random ticket, 25% a random trick; an item with no room becomes +3 chips.
- `won`: a solo run may `endless`: stage `shop` (floor stays; `leave` then takes it
  to floor + 1). A room's run never goes on.
- Chips never go below 0.

## Edge cases, as decided

- The dandy with fewer than 5 cards in the hand: the play must be the whole hand.
- A table with an empty hand and nothing left to draw, short of the target, is lost at
  once (after the magician, the last cards thrown, a thin deck).
- The vanish trick cannot take the whole hand; rise on aces only is refused.
- A charm asleep does nothing at all: it does not grow, the wallet pays nothing, the
  pocket adds no card; the eagle grows only awake.
- A beat that adds nothing is not a step (the wheel missing, the fireplace or orchid at
  0, the glove with no cards left, the die on a sum of 0). The mirror's voice is the
  `card` step with `again`.
- The refill and the magician's vanishing card happen on the winning play too: play,
  grow, draw, blown, cleared, then the eagle's grow.
- Tickets and the jackpot are used in the shop or at a table; selling and arranging
  anywhere but the end.
- `endless` is the run's to accept on any won run; the room's engine refuses it.
- The copy goes into the hand right after its original (the hand may pass its size).
  An item gift with no room is +3 chips. `collect` empties the hand, the pile and the
  spent cards, and clears the house rule.
- The hand size is set when a table starts (`Run.handSize`), so a charm sold mid-table
  changes it only at the next.

## Dealers

A run draws 8 different dealers for floors 1–8 at its start (seeded); an endless floor
draws one of the 10 at random. The house rule holds for the dealer's table only.

| id | «name» | House rule | «text» |
| --- | --- | --- | --- |
| `baroness` | البارونة | one suit silenced (drawn when the table starts: `silencedSuit`) | «أوراق ال(suit) لا تُحتسب» |
| `count` | الكونت | J, Q and K silenced | «الولد والملكة والملك لا يُحتسبون» |
| `conductor` | قائد الأوركسترا | one play fewer | «لعبة أقل» |
| `miser` | البخيل | no discards | «ممنوع الرمي» |
| `pickpocket` | النشّال | hand size −1 | «ورقة أقل في يدك» |
| `tycoon` | الثري | the target is base × 3 | «الهدف أكبر» |
| `dandy` | المتأنّق | every play is exactly 5 cards | «كل لعبة يجب أن تكون 5 أوراق» |
| `magician` | الساحر | after each play's draw, one random card of the hand vanishes to `spent` (`blown` event) | «بعد كل لعبة تختفي ورقة من يدك» |
| `inspector` | المفتّش | every hand counts as level 1 | «مستويات الأيدي لا تُحتسب» |
| `hypnotist` | المنوّم | one random charm sleeps (drawn when the table starts: `asleep`); none owned, no rule | «وسام واحد نائم» |

## Randomness

Everything random comes from the run's `seed` through one seeded generator, so two
runs with the same seed and the same deck see the same cards (a room's race is fair):

- the shuffle of a table: keyed by (seed, `deck`, floor, trial);
- the shop's goods: keyed by (seed, `shop`, floor, trial, rerolls);
- a table's gift: keyed by (seed, `gift`, floor, trial);
- the dealers: keyed by (seed, `dealers`); an endless floor's by (seed, `dealer`, floor);
- a table's rule draws (the baroness's suit, the sleeping charm): keyed by (seed,
  `curse`, floor);
- chance (the wheel, the magician's vanishing card): keyed by (seed, `luck`, luck), and
  `luck` +1 per roll.

## Refusals

Every refused move returns `{ error }` in neutral Arabic, and changes nothing:
«ليس الآن» (wrong stage), «اختر من 1 إلى 5 أوراق», «هذه الورقة ليست في يدك», «لم تبقَ
رميات», «يجب أن تكون 5 أوراق» (the dandy), «لا تملك فيشًا كافية», «لا مكان لوسام آخر»,
«لا مكان», «هذه الخدعة تحتاج أوراقًا من يدك», «لا يمكن تجاوز موزّع الطابق» (skip on a
dealer), «لا يوجد شيء كهذا».
