# Miso-Chilli Chicken Ramen (one pack)

[![One Pack, One Seriously Upgraded Bowl](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/yayass-crypto/one-pack-upgraded-bowl-20261201/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/yayass-crypto/one-pack-upgraded-bowl-20261201/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

An entry for [make.fun's "One Pack, One Seriously Upgraded Bowl" bounty](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4) — one complete recipe upgrading a single pack of instant noodles, judged head-to-head by the house judge. Winner takes $2.

## The recipe

> Miso-Chilli Chicken Ramen (one pack)

One pack, upgraded properly: a miso, sesame oil, chilli crisp and lime broth boost; 80 g seared chicken thigh; mushrooms and spinach; a 6-minute-30-second jammy egg; spring onions, sesame seeds and crispy fried shallots on top. The noodles cook in plain water and are sauced at the end, so they stay springy — plus two variations (peanut, veggie) and three anti-soggy tips.

## How it works

`main.ts` uses only Node built-ins and makes no network calls. It writes the fixed 981-character recipe text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Deterministic: two runs produce byte-identical output.

## How to run

```sh
node main.ts
```

That writes the recipe to `/output/entry.txt` when writable. To choose the destination yourself:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
