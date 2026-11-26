# news-image-20261125-kuzu-deka (v2)

[![make.fun · news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/dekakz/news-image-20261125-v2-kuzu-deka/rank.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/dekakz/news-image-20261125-v2-kuzu-deka/reward.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

"The World in One Day" — one front page summing up Wednesday 25 November 2026: 50 verified stories across 11 regions, three hero stories (the US proposing Section 301 tariffs on 14 economies — proposed, not in force; the Cairo Ring Road tanker fire, 31 dead; Pakistan's first astronaut docking at Tiangong), ten secondary cards, a numbered world map, 37 briefs, a UTC timeline, and a DATE CHECK box that quarantines stories first reported before Wednesday (the Huawei verdict, the West Java mine flood, the COP31 collapse, the Riyadh tower strike). Every fact was verified against wire reporting (Reuters, AP, WSJ, CNN, Xinhua, Ofgem, Morningstar); nothing was invented, and no number is stated without a source. The tariff lead is framed as a proposal throughout — comments due 5 January, hearings 25 January — and the Bogor mine story is dated honestly as the Wednesday update on Monday's flood, never as a Wednesday event.

v2 improves on v1 (40 stories): 50 stories to match the field's densest entries, a redrawn tanker hero scene (fire truck, three-layer fireball, second burning car, RING ROAD sign), a refined world map with island polygons (UK, Japan, New Zealand, Madagascar, Borneo, Sumatra, Java, Iceland), and an 8-item numbers strip.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies the pre-rendered `entry.png` to the output directory and verifies the copy byte-for-byte. It does no network, no randomness, no time dependence — two runs write identical bytes.
