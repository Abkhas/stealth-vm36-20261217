# THE MOONWATER TERRACES

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm36-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm36-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

Bank $640 safe — or carry it ×1.75 for $1,120, alarm +12%.

A night harvester steals golden sheaves from moonlit rice
terraces where one broad band of reed-shadow slides across
bright moonwater every twelve seconds. Inside the band you are
hidden; the forecast is exact, so the turn is a plan, not a
surprise. The cover is deliberately sparse — red cones, one
teal band, one green gate, one gold sheaf, six labels total —
and every other system lives on the almanac proof screen.
Wardens who nearly catch you remember your crossing and
patrol it faster next round.

- **384 levels** = 48 terraces × 8 moon turns, **1,152 medals**,
  **24 cover kinds**, **7 named rounds** with par times, all
  summed by `node tools/verify.mjs`, which also walks a
  patience bot through every level unseen.
- **Bank vs carry.** Bank the sheaf for face value, or carry
  it out for ×1.75 while the alarm climbs +12% — and drop it
  all if seen.
- **Recoverable detection.** A near miss raises the watch;
  break the sight line, stay in the band, and wary cools
  78% → 0% in 6 s. Seen seals the gate for 8 s; it never
  ends the round.
- **Priced tools.** Pebble tin −$25, reed veil −$150, bund
  pick −$75. Waiting is priced too.
- Named wardens with suspicion bars and memory, footfall and
  moonwater splash, heron alarms, lamps to douse, an oxcart
  of moving cover.

## Play

Open `game/index.html`. WASD/arrows move, Shift sneaks,
E takes the sheaf, B banks at the west bund, 1–3 tools,
click tosses a pebble, R retries. Steal the sheaf, then out
the green gate unseen.

## Verify the numbers

```sh
node tools/verify.mjs
python3 tools/render-screenshots.py
```
