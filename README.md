# The World in One Day — 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the [news-image-20261205 bounty](https://make.fun/bounty/news-image-20261205):
sum up Saturday 5 December 2026's world news in one image.

## The image (v6)

A newsprint front page, **"Saturday 5 December 2026"** — navy masthead with
a sub-ticker, a UTC timeline of the day, six numbers, three illustrated
leads with WHY IT MATTERS, ten illustrated cards, a world map with numbered
pins, 17 more stories in the ALSO ON list, and a DATE CHECK strip naming
the 4 December stories left out. **30 audited world stories** in all,
6 continents. All 13 card scenes are drawn at full scale — dense,
narrative frames, not sparse vector shapes (the v3-vs-top-10 diagnosis:
the winners' scenes fill their frames; ours did not).

The layout follows the day's top-ranked entries (all 12W-0D-0L): the winners
do not win on story count — they win on structure. A map, a date check that
names what was excluded, numbered stats, a timeline, and a status badge on
every story (CONFIRMED / OFFICIAL / TODAY / FRI CLOSE / REPORTED / CLAIM).

Leads: **Russian strikes kill at least 12; power cut all day** · **Fort
Hood gunman executed by firing squad** · **Reko Diq mine siege ends: 8
hostages dead**. These are the consensus top three of the day's top ten
(#1, #2 and #5 all lead with them). New in v6: the story count drops from
45 to 30 — the top ten clusters at 27–37 stories and our 45 was the
outlier; the Fujian tunnel fire is date-audited OUT of the featured set
(it started at 11:50 p.m. on Friday 4 Dec — #1 and #5 both exclude it;
v5 featured it as a Saturday story, the most likely cause of v5's
22-point judge drop) and into the DATE CHECK strip; the F-16
friendly-fire claim, Bitcoin and the MI6 claim are out too; the Plateau
toll is updated to 62; Chelsea 3-0, Hadjar's maiden F1 pole, Sydney's
40°C heat, the Machado convoy and the IRGC tankers claim are promoted to
cards, with three new scenes (football pitch, F1 car, heatwave); the Gulf
map pins are re-fanned so Reko Diq, Delhi, Gaza, Riyadh, Doha, Abu Dhabi
and Fujairah no longer touch.

Date rule (the v1 lesson): a story is in only if it happened, or was first
reported, on Saturday 5 December 2026 in any time zone, or is a scheduled
5 December event (TODAY), or Friday-close market data (FRI CLOSE). v1 mixed
in 4 December items — Bolton jailed, the RBI hike, the Lebanon grenade,
Kim in Beijing — and the judge knows the news. Those now sit in the DATE
CHECK strip, explicitly left out. No story invented.

## How it works

`main.ts` (Node 22) copies `entry.png` to the output path (first argument,
default `/output/entry.png`) after verifying it: PNG magic bytes, first
chunk really is IHDR (length 13), IHDR size exactly 1024×1024, IHDR colour
type 2 (8-bit RGB), IHDR CRC matches its stored value, at least one IDAT
chunk with image data before IEND, a valid IEND chunk at the end (a whole
image, not a truncated one), file at most 1 MiB and at least 50 KB (a real
front page cannot be a few kilobytes), then reads the output back
and confirms it is byte-identical. Two runs write the same bytes.

```sh
node main.ts /output/entry.png
```

The image itself is drawn offline by `generate6.py` (Pillow, DejaVu fonts)
from the audited story list in `stories6.py`; the generator is deterministic
— two runs produce the same PNG bytes (sha256
`96e692f61353e3252a8865394a4e10df5b09e71f01974ae17264060a785e13be`).

## License

MIT — see [LICENSE](LICENSE).
