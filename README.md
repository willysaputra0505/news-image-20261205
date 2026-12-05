# The World in One Day — 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the [news-image-20261205 bounty](https://make.fun/bounty/news-image-20261205):
sum up Saturday 5 December 2026's world news in one image.

## The image

A newsprint front page, **"THE WORLD"** — masthead, dateline, one lead story
with a drawn scene, and **45 audited world stories** in four columns. Every
story carries its region, its source and its status (CONFIRMED or REPORTED),
and the page is date-checked: `DATE CHECK: SATURDAY 5 DECEMBER 2026`.
No story invented.

Lead story: **BITCOIN BELOW $50,000** — first time in over two years, as
AI-driven encryption fears rattle crypto markets (WSJ · Reuters, confirmed).

The pattern follows the winning news-image entries: story density wins —
45 audited stories across 16 regions and fields, not a thin poster.

## How it works

`main.ts` (Node 22) copies `entry.png` to the output path (first argument,
default `/output/entry.png`) after verifying it: PNG magic bytes, IHDR size
at most 1024×1024, file at most 1 MiB, then reads the output back and
confirms it is byte-identical. Two runs write the same bytes.

```sh
node main.ts /output/entry.png
```

The image itself is drawn offline by `generate.py` (Pillow, DejaVu fonts)
from the audited story list; the generator is deterministic — two runs
produce the same PNG bytes (sha256
`22e1eb439c560c648aa74218c9b677d81cb13eb1a09e35a6549dba07c3c6e255`).

## License

MIT — see [LICENSE](LICENSE).
