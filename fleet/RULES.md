# معركة الأساطيل: the rules

Every rule of a battle, with its numbers. `shared/fleet/` implements this file; when the
two disagree, this file decides, and when it is wrong it is fixed here first. The types
are `shared/fleet/types.ts`. Arabic in «» is what the screen says (neutral Arabic).

This is its own game in a well-known genre (two hidden fleets on a grid, shots called by
coordinate). It uses none of another game's names, art, layouts or look.

## The grid

- 9 × 9: rows A–I «أ…» are not used; the screen writes the Latin letter and the digit
  («B3»), and says the row by its radio word (below). A cell is a number 0–80: row × 9 +
  column (A1 = 0, A9 = 8, B1 = 9, I9 = 80).
- Radio words for the rows (said in announcements): A «ألفا», B «برافو», C «تشارلي»,
  D «دلتا», E «إيكو», F «فوكستروت», G «غولف», H «هوتيل», I «إنديا». «برافو 3» is B3.

## The fleet

Each side commands five crafts, each a straight line of cells:

| id | «name» | Length (hits to sink) | Special weapon (advanced) |
| --- | --- | --- | --- |
| `battleship` | البارجة | 5 | `salvo` «رشقة صواريخ», 2 per game |
| `attackPlane` | القاذفة | 4 | `raid` «غارة جوية», 2 per game |
| `spyPlane` | طائرة الاستطلاع | 3 | none |
| `fighter` | المقاتلة | 3 | none |
| `tank` | الدبابة | 2 | `blast` «قصف مدفعي», 4 per game |

17 cells in all.

## Placement

- Each craft lies along a row (`h`, from its cell rightwards) or down a column (`v`, from
  its cell downwards); never diagonally; wholly on the grid; never on a cell of another
  craft. Crafts may touch.
- `checkLayout` refuses a layout that is not each of the five once, or breaks the above,
  with an Arabic reason. `randomLayout(rand)` makes a valid one (every valid layout
  possible, none favoured beyond the generator's uniform picks).
- A fleet is fixed once its side says ready; it never moves.

## Attacks

Classic: one attack per turn, always a `shot`. Advanced: three attacks per turn, at most
one of them a special weapon; the specials:

- `shot`: one cell, not struck before.
- `salvo` (the battleship, afloat, uses left): the cell and its four diagonal neighbours
  (an X of 5), those on the grid. The centre must not be struck before.
- `raid` (the attack plane, afloat, uses left): starts on an edge cell and runs `h` along
  that row or `v` along that column, away from the edge it starts on (a cell on column 1
  runs `h` rightwards, on column 9 leftwards; row A runs `v` downwards, row I upwards; a
  corner may take either way). It strikes each cell in turn until it strikes a craft's
  cell not hit before: that one is a hit and the raid stops; empty cells before it are
  misses; cells already struck are passed over without striking again. Finding nothing,
  every cell it crossed is a miss.
- `blast` (the tank, afloat, uses left): a 2 × 2 with the cell as its top-left; the cell
  must leave room (column ≤ 8, row ≤ H).
- `scan` (any craft afloat, no limit): the 3 × 3 around the cell (those on the grid). It
  strikes nothing: it says «found» if any of those cells holds a craft's cell not yet hit,
  else «clear», and a clear scan marks all its cells as misses (nothing there).

A special (salvo, raid, blast, scan) counts as the turn's one special; the turn's other
attacks are shots. A cell already struck is never struck again by a salvo or a blast:
those cells are skipped (they report nothing new). A craft is **sunk** when every one of
its cells is hit; an attack's outcome names the crafts it sank, with their cells.

## Turns and the end

- Both sides place their fleets (secretly, at the same time), then say ready. The battle
  starts when both are ready; who fires first is the host's pick («أنا»، «الخصم»، «قرعة»)
  or, against the computer, a coin.
- The side on turn makes its attack(s); then the other side's turn. A hit grants no
  extra attack.
- The moment a side's fifth craft sinks, the other side wins (mid-turn too).
- A player may resign at any time in the battle. A phone gone from the room for a minute
  lets the other claim the battle (as in the arcade's other duels).

## What each side knows

- Its own fleet, and every attack on it (where, hit or miss).
- Of the other's grid: each cell it struck (hit or miss), the crafts it sank with their
  cells (`sunk` cells), and its scans: a found scan's cells stay «somewhere here» until
  struck; a clear scan's cells are misses. Never the other's fleet beyond that.
- `Knowledge` is exactly this, and all the computer may look at.

## The computer

Three officers, each a function of `Knowledge` only (never the hidden fleet):

| Level | «name» | How it fires |
| --- | --- | --- |
| `easy` | الملازم | at random unknown cells; after a hit, tries its neighbours half the time |
| `medium` | الرائد | hunts on a checkerboard (the smallest craft afloat sets its spacing), and after a hit follows the line until the craft sinks |
| `hard` | الأدميرال | weighs every cell by how many placements of the crafts still afloat could cover it, given every hit, miss, sunk craft and scan; fires at the heaviest; targets around unsunk hits first |

In the advanced game the computer also uses its specials: the tank's blast over the
heaviest 2 × 2, the salvo over the heaviest X, a raid along the row or column with the
most weight, a scan over the heaviest 3 × 3 when nothing is being targeted; each only
while it has uses and the craft is afloat, and at most one per turn.

Measured over many seeded battles against random fleets, classic: the admiral sinks a
fleet in fewer shots on average than the major, the major in fewer than the lieutenant.

## Refusals

Every refused attack returns an Arabic reason and changes nothing: «ليس دورك»، «هذه الخانة
ضُربت من قبل» (also a blast or a raid that would strike no new cell; a scan never is)،
«هذا السلاح غير متاح»، «انتهت مرات هذا السلاح»، «سلاح خاص واحد في الدور»، «الغارة تبدأ
من طرف الشبكة»، «القصف يحتاج مربعًا كاملًا داخل الشبكة»، «خارج الشبكة». A refused fleet:
«رتّب أسطولك كاملًا أولًا» (incomplete), «ترتيب الأسطول غير صالح» (malformed), «كل قطعة
مرة واحدة فقط», «لا تضع قطعة فوق أخرى», «خارج الشبكة».

A raid may leave out its way: it comes from the edge (column 1 or 9 runs `h`, row A or I
runs `v`, a corner runs `h` unless told).
