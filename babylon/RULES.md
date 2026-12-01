# جنجفة بابل: the rules

Every rule of a run, with its numbers. `shared/run/` implements this file; when the
two disagree, this file decides, and when it is wrong it is fixed here first. The
types are `shared/run/types.ts`. Arabic in «» is what the screen says.

## The idea

A run is one player opening Babylon's gates with a deck of 52 cards. Each gate has
three trials: two guards and the gate's keeper, a beast with a curse. A trial asks for
a number of points; the player has a few **plays** (up to 5 cards, scored as a poker
hand) and a few **discards** to reach it. Between trials the player spends silver in
the bazaar on **seals** (cylinder seals that change how hands score), **star
tablets** (a hand's level up) and **omens** (change cards). Beat the last gate's keeper
and the run is won; run out of plays short of a target and it is lost.

## Cards

- 52 cards: 4 suits × 13 ranks. Suits `sun` «شمس», `moon` «هلال», `star` «نجمة»,
  `spade` «مسحاة». Ranks 2–10, J (11) «ولد», Q (12) «بنت», K (13) «شايب», A (14) «آص».
- The starting deck's ids are 1–52: suit order `sun, moon, star, spade`, rank 2→A in
  each (`sun 2` is 1, `sun A` is 13, `moon 2` is 14 …). New cards take `nextCardId`.
- A card's **value** (points when it scores): 2–10 their number, J Q K 10, A 11.
- A **finish** (from an omen), applied when the card scores, after its value:
  - `glazed` «مزجّج» (lapis glaze): +4 mult.
  - `inscribed` «منقوش» (cuneiform): +35 points.
  - `golden` «مذهّب»: +2 silver.

## Hands

From the played cards (1 to 5) the best of these, strongest first. The **scoring
cards** are the ones that make the hand; the rest of what was played scores nothing.

| Type | «» | Made of | Scoring cards | Base points × mult | Per level |
| --- | --- | --- | --- | --- | --- |
| `five` | خمسة | five of one rank | all 5 | 130 × 11 | +40 / +3 |
| `straightFlush` | تسلسل ملوّن | a straight in one suit | all 5 | 110 × 8 | +40 / +4 |
| `four` | أربعة | four of one rank | the 4 | 70 × 6 | +32 / +3 |
| `fullHouse` | فُل | three of a rank and two of another | all 5 | 48 × 4 | +26 / +2 |
| `flush` | لون | five of one suit | all 5 | 40 × 4 | +20 / +2 |
| `straight` | تسلسل | five ranks in a row | all 5 | 36 × 4 | +28 / +2 |
| `three` | ثلاثة | three of one rank | the 3 | 32 × 3 | +22 / +2 |
| `twoPair` | زوجين | two pairs | the 4 | 24 × 2 | +18 / +1 |
| `pair` | زوج | two of one rank | the 2 | 12 × 2 | +12 / +1 |
| `high` | أعلى ورقة | anything else | the highest one | 6 × 1 | +8 / +1 |

- A straight is five different consecutive ranks. The ace is high (10 J Q K A) or low
  (A 2 3 4 5), never both (Q K A 2 3 is no straight).
- Five of a rank needs a copied card (the twin omen); five of a rank in one suit is a
  `five`.
- A hand's **level** starts at 1. Base at level n = base + (n − 1) × per level.
- `high`: when the highest rank is shared (two cards can't be: that is a pair), it is
  the single highest card; an ace is highest.
- A **silenced** card (a keeper's curse) still makes the hand, but scores nothing:
  no value, no finish, no seal answers it.

## Scoring a play

In this order, every beat a `ScoreStep` with the running points and mult after it:

1. `hand`: the hand's base points and mult at its level.
2. Each scoring card, **in the order played** (the order of `cards` in the action):
   - silenced: a `card` step with `silenced`, nothing added, nothing else for it.
   - its value to points (`card` step), then its finish (`finish` step), then each
     seal that answers a card, in the seals' order (`seal` steps with `card`).
   - The echo seal: the first scoring card that is not silenced does all of this a
     second time (`card` with `again`, its finish and its seals again).
3. Each seal that answers the hand, in the seals' order (`seal` steps). A seal that
   answers cards may also answer the hand (none does today).
4. score = floor(points × mult). Mult may be fractional (×1.5); show it with at most
   one decimal.

A seal put to sleep by Lamashtu does nothing. `add.times` multiplies the mult
(×3: mult = mult × 3); `add.mult` adds to it; `add.points` to the points; `add.silver`
goes to the player's silver at once.

## Seals

At most **5** owned. Their order on the string is the order they speak; the player can
rearrange them (`arrange`). Sold for floor(price ÷ 2), at least 1. No two of the same
seal: the bazaar never offers one the player owns.

**Contains** means the played cards contain that shape, whatever the hand was called:
a full house contains a pair, two pairs and a three; a four contains a pair and a
three; a five contains a pair, a three and a four; a straight flush contains a
straight and a flush. (`twoPair` is contained by two pair and full house only.)

| id | «name» | Rarity | Price | When | Effect | «text» |
| --- | --- | --- | --- | --- | --- | --- |
| `scribe` | الكاتب | common | 4 | hand | +4 mult | «+4 مضاعف» |
| `farmer` | الفلّاح | common | 4 | hand | +50 points | «+50 نقطة» |
| `ishtar` | عشتار | common | 5 | card | a scoring `star`: +12 points, +2 mult | «كل نجمة تنحسب: +12 نقطة و+2 مضاعف» |
| `shamash` | شمش | common | 5 | card | a scoring `sun`: same | «كل شمس تنحسب: +12 نقطة و+2 مضاعف» |
| `sin` | سين | common | 5 | card | a scoring `moon`: same | «كل هلال ينحسب: +12 نقطة و+2 مضاعف» |
| `marduk` | مردوخ | common | 5 | card | a scoring `spade`: same | «كل مسحاة تنحسب: +12 نقطة و+2 مضاعف» |
| `enkidu` | أنكيدو | common | 4 | hand | contains a pair: +8 mult | «إذا بيها زوج: +8 مضاعف» |
| `rivers` | دجلة والفرات | common | 5 | hand | contains two pair: +60 points, +6 mult | «إذا بيها زوجين: +60 نقطة و+6 مضاعف» |
| `pebbles` | حصى الفرات | common | 5 | card | a scoring 2, 3, 4 or 5: +4 mult | «كل ورقة من 2 لـ 5 تنحسب: +4 مضاعف» |
| `priestess` | الكاهنة | common | 5 | card | a scoring J, Q or K: +25 points | «كل ولد أو بنت أو شايب: +25 نقطة» |
| `merchant` | التاجر | common | 5 | end | +4 silver in a trial's rewards | «آخر كل محاولة تعبرها: +4 فضة» |
| `caravan` | القافلة | common | 4 | discard | +1 silver per discard | «كل رمية: +1 فضة» |
| `bricks` | الطابوق | common | 5 | hand, grows | +grow points; each card discarded: grow +3 | «+3 نقاط دائمة لكل ورقة ترميها (هسه +N)» |
| `dawn` | الفجر | common | 5 | hand | the trial's first play: +12 mult | «أول لعبة بكل محاولة: +12 مضاعف» |
| `silent` | الحارس الصامت | common | 5 | hand | +2 mult per card left in the hand (after the play, before the draw) | «+2 مضاعف لكل ورقة باقية بيدك» |
| `trio` | الثالوث | uncommon | 6 | hand | contains a three: +14 mult | «إذا بيها ثلاثة: +14 مضاعف» |
| `ziggurat` | الزقورة | uncommon | 6 | hand | contains a straight: +100 points, +8 mult | «إذا بيها تسلسل: +100 نقطة و+8 مضاعف» |
| `gardens` | الجنائن المعلّقة | uncommon | 6 | hand | contains a flush: +14 mult | «إذا بيها لون: +14 مضاعف» |
| `palm` | النخلة | uncommon | 6 | hand, grows | +grow mult; each play of exactly 5 cards: grow +1 (before it speaks) | «+1 مضاعف دائم كل ما تلعب 5 أوراق (هسه +N)» |
| `sixty` | الستّيني | uncommon | 6 | hand | the scoring cards' values (not silenced) add up to a multiple of 6: ×2 | «إذا مجموع الأوراق المنحسبة يقبل القسمة على 6: ×2» |
| `eclipse` | الكسوف | uncommon | 7 | hand | the scoring cards (not silenced) hold a `sun` and a `moon`: ×2 | «إذا بين المنحسبة شمس وهلال: ×2» |
| `knuckles` | الكعاب | uncommon | 6 | hand | one chance in 3: ×3 | «فرصة 1 من 3: ×3» |
| `treasury` | خزانة بابل | uncommon | 6 | hand | +1 mult per 3 silver held | «+1 مضاعف لكل 3 فضة عندك» |
| `bag` | الجراب | uncommon | 6 | always | hand size +1 | «+1 ورقة بيدك» |
| `porter` | الحمّال | uncommon | 6 | always | +1 discard per trial | «+1 رمية بكل محاولة» |
| `echo` | الصدى | uncommon | 7 | card | the first scoring card scores twice | «أول ورقة تنحسب تنحسب مرتين» |
| `lamassu` | اللامسو | rare | 8 | always | +1 play per trial | «+1 لعبة بكل محاولة» |
| `hammurabi` | حمورابي | rare | 8 | hand | 5 cards played and all 5 score (none silenced): ×3 | «إذا لعبت 5 وكلها انحسبت: ×3» |
| `gilgamesh` | گلگامش | rare | 9 | hand, grows | ×(1.5 + grow); each keeper beaten while owned: grow +0.5 | «×1.5، ويزيد ×0.5 كل ما تغلب حارس بوابة (هسه ×N)» |
| `nebuchadnezzar` | نبوخذنصر | rare | 9 | card | a scoring Q or K: ×1.5 | «كل بنت أو شايب تنحسب: ×1.5» |
| `tiamat` | تيامات | rare | 8 | hand, always | ×3; and one discard fewer per trial | «×3، بس رمية أقل بكل محاولة» |
| `epic` | الملحمة | rare | 8 | hand | the trial's last play (no plays left after it): ×3 | «آخر لعبة بالمحاولة: ×3» |

- "always" seals change the trial's numbers when it starts (hand size, plays,
  discards). Bought or sold mid-trial, they change nothing until the next trial.
- A growing seal's `grow` starts at 0 and is kept when it moves on the string; sold, it
  is lost. Each growth is a `grow` event.
- `knuckles` rolls with the run's luck (below): a roll in [0, 3), ×3 on 0.

## Items: tablets and omens

At most **2** held. Used with `use`; sold for 1 silver. A tablet or the treasure can be
used in the bazaar or in a trial; an omen that changes cards needs a trial (the cards
are chosen from the hand, `cards` in the action, 1 up to its count).

**Star tablets**, price 3: the hand's level +1. Each is named for stars of its shape:

| id | «name» | Hand |
| --- | --- | --- |
| `tablet:high` | سهيل | high |
| `tablet:pair` | الفرقدان | pair |
| `tablet:twoPair` | الشعريان | twoPair |
| `tablet:three` | حزام الجبّار | three |
| `tablet:straight` | بنات نعش | straight |
| `tablet:flush` | المجرّة | flush |
| `tablet:fullHouse` | الثريّا | fullHouse |
| `tablet:four` | مربّع الفرس | four |
| `tablet:straightFlush` | الجوزاء | straightFlush |
| `tablet:five` | الإكليل | five |

**Omens**, price 3 (the treasure 4):

| id | «name» | Cards | Effect |
| --- | --- | --- | --- |
| `omen:sun` `omen:moon` `omen:star` `omen:spade` | فال الشمس / الهلال / النجمة / المسحاة | 1–3 | they take that suit |
| `omen:rise` | فال الصعود | 1–2 | rank +1 (an ace stays an ace; all aces: refused) |
| `omen:clay` | فال الطين | 1–2 | destroyed: gone from the hand and the deck |
| `omen:twin` | فال التوأم | 1 | a copy (same rank, suit, finish, a new id) joins the deck and the hand |
| `omen:lapis` | فال اللازورد | 1–2 | glazed |
| `omen:cuneiform` | فال المسمار | 1–2 | inscribed |
| `omen:gold` | فال الذهب | 1 | golden |
| `omen:treasure` | فال الكنز | 0 | +8 silver |

A card's change keeps its id and its place in the hand. A `use` event carries the
changed cards as they now are, the removed ids, and the silver or level gained.

## The road: gates and trials

The eight gates, in order (Babylon's own), gate 8 is Ishtar's:

| Gate | «name» | Base target |
| --- | --- | --- |
| 1 | بوابة سين | 250 |
| 2 | بوابة أدد | 700 |
| 3 | بوابة شمش | 1,800 |
| 4 | بوابة أوراش | 4,500 |
| 5 | بوابة إنليل | 10,000 |
| 6 | بوابة زبابا | 19,000 |
| 7 | بوابة مردوخ | 33,000 |
| 8 | بوابة عشتار | 52,000 |

Past 8 (a solo run gone on): gate n's base is 52,000 × 1.7^(n − 8), its name «البوابة
n». A room's shorter run (3 or 5 gates) uses gates 1–3 or 1–5 with these targets.

Each gate's trials: 0 «حرس الباب» (base × 1), 1 «حرس السور» (base × 1.5), 2 the keeper
(base × 2; Anzu × 3). A target is rounded to a tidy number: to 10 under 1,000, to 50
under 10,000, to 500 under 100,000, then to 5,000.

## A trial

- Start (`fight`): hand size 8, plays 4, discards 3, each changed by the "always"
  seals and the keeper. Never below: hand size 1, plays 1, discards 0. `total` 0,
  `played` 0. The draw pile is the whole deck shuffled (seeded, below); the hand is
  drawn from its top; a `deal` event.
- `play`: 1–5 cards from the hand, none twice. Scored (above); the score adds to
  `total`; plays −1; `played` +1; the cards go to `spent`. Then the hand refills from
  the draw pile to the hand size (`draw` event, only when at least one card came).
  - `total` ≥ `target`: the trial is beaten (below), even with plays left.
  - Otherwise, no plays left: the run is lost (`lost` event, stage `lost`).
- `discard`: 1–5 cards, only with discards left. Discards −1; cards to `spent`; seals
  that answer a discard (`caravan`, `bricks`); refill (`draw`).
- `order`: the hand rearranged; the same ids, any order. Allowed in a trial.
- The draw pile may run dry: the hand stays smaller.
- A play or a discard is at most 5 cards, each in the hand now.

## Beaten: cashout, the bazaar, the road on

- Beaten (`cleared` event): `rewards` computed, stage `cashout`. The keeper beaten:
  `keepersBeaten` +1, and gilgamesh grows. `stats.cleared` +1.
  - trial reward: 3 (guard 1), 4 (guard 2), 5 (keeper);
  - plays: +1 per play left;
  - interest: +1 per 5 silver held (before these rewards), at most 4;
  - seals: the merchant's 4.
- `collect`: silver += rewards.total. The last gate's keeper beaten (gate = `gates`):
  stage `won` (`won` event). Otherwise stage `bazaar` with fresh goods.
- The bazaar: 2 stalls. Each stall: a seal 60%, a tablet 25%, an omen 15%. A seal's
  rarity: common 70%, uncommon 25%, rare 5%; never one owned or in the other stall
  (if none is left of a rarity, another rarity). The two stalls never offer the same
  tablet or omen.
  - `buy`: price ≤ silver, room for it (5 seals, 2 items); the stall empties.
  - `reroll`: 4 silver, +1 for each reroll before it this visit; both stalls new.
  - `sell`, `use` (a tablet, the treasure), `arrange` as anywhere.
  - `leave`: on to the next trial: trial +1, or the next gate's trial 0. Stage `map`.
- `map`: the trial ahead. Trials 0 and 1 may be slipped past with `skip`: the `gift`
  shown is taken (`skip` event) and the next trial's map follows; no rewards, no
  bazaar. The keeper's trial cannot be skipped. Gifts (seeded, below): 50% silver
  (+6), 25% a random tablet, 25% a random omen; an item with no room becomes +3 silver.
- `won`: a solo run may `endless`: stage `bazaar` (gate stays; `leave` then takes it
  to gate + 1). A room's run never goes on.
- Silver never goes below 0 (no debt).

## Edge cases, as decided

- Ereshkigal with fewer than 5 cards in the hand: the play must be the whole hand.
- A trial with an empty hand and nothing left to draw, short of the target, is lost at
  once (after Pazuzu, the last cards thrown, a thin deck).
- The clay omen cannot take the whole hand; rise on aces only is refused.
- A seal asleep does nothing at all: it does not grow, the merchant pays nothing, the
  bag adds no card; gilgamesh grows only awake.
- A beat that adds nothing is not a step (knuckles missing, bricks or palm at 0, silent
  with no cards left, sixty on a sum of 0). The echo's voice is the `card` step with `again`.
- The refill and Pazuzu's wind happen on the winning play too: play, grow, draw, blown,
  cleared, then gilgamesh's grow.
- Tablets and the treasure are used in the bazaar or a trial; selling and arranging
  anywhere but the end.
- `endless` is the run's to accept on any won run; the room's engine refuses it.
- The twin's copy goes into the hand right after its original (the hand may pass its
  size). An item gift with no room is +3 silver. `collect` empties the hand, the pile
  and the spent cards, and clears the curse.
- The hand size is set when a trial starts (`Run.handSize`), so a seal sold mid-trial
  changes it only at the next.

## Keepers

A run draws 8 different keepers for gates 1–8 at its start (seeded); an endless gate
draws one of the 10 at random. The curse holds for the keeper's trial only.

| id | «name» | Curse | «text» |
| --- | --- | --- | --- |
| `lion` | الأسد | one suit silenced (drawn when the trial starts: `silencedSuit`) | «ورق الـ(suit) ساكت» |
| `dragon` | المشخشو | J, Q and K silenced | «الولد والبنت والشايب ساكتين» |
| `bull` | ثور السماء | one play fewer | «لعبة أقل» |
| `scorpion` | الرجل العقرب | no discards | «ماكو رمي» |
| `humbaba` | خمبابا | hand size −1 | «ورقة أقل بيدك» |
| `anzu` | أنزو | the target is base × 3 | «الهدف أكبر» |
| `ereshkigal` | إرشكيگال | every play is exactly 5 cards | «كل لعبة لازم 5 أوراق» |
| `pazuzu` | پازوزو | after each play's draw, one random card of the hand is blown away to `spent` (`blown` event) | «كل لعبة تطير ورقة من يدك» |
| `nergal` | نرگال | every hand counts as level 1 | «مستويات الأيادي ما تنحسب» |
| `lamashtu` | لاماشتو | one random seal sleeps (drawn when the trial starts: `asleep`); none owned, no curse | «ختم واحد نايم» |

## Randomness

Everything random comes from the run's `seed` through one seeded generator, so two
runs with the same seed and the same deck see the same cards (a room's race is fair):

- the shuffle of a trial: keyed by (seed, `deck`, gate, trial);
- the bazaar's goods: keyed by (seed, `bazaar`, gate, trial, rerolls);
- a trial's gift: keyed by (seed, `gift`, gate, trial);
- the keepers: keyed by (seed, `keepers`); an endless gate's by (seed, `keeper`, gate);
- a trial's curse draws (the lion's suit, the sleeping seal): keyed by (seed, `curse`,
  gate);
- chance (the knuckles, Pazuzu's wind): keyed by (seed, `luck`, luck), and `luck` +1
  per roll.

## Refusals

Every refused move returns `{ error }` in light Iraqi Arabic, and changes nothing:
«مو وقتها» (wrong stage), «اختار من 1 لـ 5 أوراق», «هاي الورقة مو بيدك», «ما بقت رميات»,
«لازم 5 أوراق» (Ereshkigal), «ما عندك فضة كافية», «ماكو مكان للختم», «ماكو مكان»,
«هذا الفال يحتاج أوراق من يدك», «حارس البوابة ما ينعبر» (skip on a keeper), «ماكو هيج شي».
