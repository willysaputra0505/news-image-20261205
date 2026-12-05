# The World in One Day — 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the [news-image-20261205 bounty](https://make.fun/bounty/news-image-20261205):
sum up Saturday 5 December 2026's world news in one image.

## The image (v4)

A newsprint front page, **"Saturday 5 December 2026"** — navy masthead with
a sub-ticker, a UTC timeline of the day, six numbers, three illustrated
leads with WHY IT MATTERS, ten illustrated cards, a world map with numbered
pins, 32 more stories in the ALSO ON list, and a DATE CHECK strip naming
the 4 December stories left out. **45 audited world stories** in all,
6 continents. All 13 card scenes are drawn at full scale — dense,
narrative frames, not sparse vector shapes (the v3-vs-top-10 diagnosis:
the winners' scenes fill their frames; ours did not).

The layout follows the day's top-ranked entries (all 12W-0D-0L): the winners
do not win on story count — they win on structure. A map, a date check that
names what was excluded, numbered stats, a timeline, and a status badge on
every story (CONFIRMED / OFFICIAL / TODAY / FRI CLOSE / REPORTED / CLAIM).

Leads: **US F-16 goes down near Hormuz; pilot rescued** · **Gambians vote
as Barrow seeks a third term** · **Ukraine enforces all-day power cuts
after grid strikes**. The F-16 leads because four of the day's top ten
lead with it — it is the day's biggest hard-news story. New in v4: the
Venezuela rally at Coromoto (González back from exile, joining Machado)
is a featured card and SpiceJet moves to the ALSO ON list; the Gaza tents
flooded (2 Dec) and Duterte's defence rests (4 Dec) were caught misdated
by a web-search audit and moved out of the 45 into the DATE CHECK strip;
the numbers strip swaps "62 Papua" for "65 yrs — Fort Hood, first since
1961"; Bolivia's diesel strike (day six) and Meloni's Atreju keynote
(18:00) join the ALSO ON list. The China AI-hack story (NYT, 4 Dec) was
deliberately NOT added, and the EU–Ukraine joint statement (4 Dec 22:00
UTC, midnight 5 Dec in Kyiv) stays a one-line ALSO item, not a lead.

Date rule (the v1 lesson): a story is in only if it happened, or was first
reported, on Saturday 5 December 2026 in any time zone, or is a scheduled
5 December event (TODAY), or Friday-close market data (FRI CLOSE). v1 mixed
in 4 December items — Bolton jailed, the RBI hike, the Lebanon grenade,
Kim in Beijing — and the judge knows the news. Those now sit in the DATE
CHECK strip, explicitly left out. No story invented.

## How it works

`main.ts` (Node 22) copies `entry.png` to the output path (first argument,
default `/output/entry.png`) after verifying it: PNG magic bytes, IHDR size
exactly 1024×1024, IHDR colour type 2 (8-bit RGB), IHDR CRC matches its
stored value, at least one IDAT chunk with image data before IEND, a valid
IEND chunk at the end (a whole image, not a truncated one), file at most
1 MiB, then reads the output back and confirms it is byte-identical. Two
runs write the same bytes.

```sh
node main.ts /output/entry.png
```

The image itself is drawn offline by `generate4.py` (Pillow, DejaVu fonts)
from the audited story list in `stories4.py`; the generator is deterministic
— two runs produce the same PNG bytes (sha256
`c9d5b971af427654231eaa287e1c7b26ff43b8f11d370e15006a33d536f83a2b`).

## License

MIT — see [LICENSE](LICENSE).
