# The World in One Day — 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/willysaputra0505/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the [news-image-20261205 bounty](https://make.fun/bounty/news-image-20261205):
sum up Saturday 5 December 2026's world news in one image.

## The image (v5)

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

Leads: **Gambians vote by marble as Barrow seeks a third term** · **Fort
Hood gunman executed by firing squad** · **Ukraine enforces all-day power
cuts after grid strikes**. Gambia leads because five of the day's top ten
lead with it. New in v5: the F-16 is demoted out of the leads — its crash
was Friday 4 Dec (only Iran's friendly-fire claim is Saturday news);
Papua (toll 62 was a Fri 4 Dec press conference) and the Putin–Modi pacts
(signed 4 Dec) are out of the 45 and into the DATE CHECK strip; Fort Hood
is updated to executed at 1:17 p.m. CT; Bitcoin's crash deepens to about
$42,000; five new full-scale scenes (Fujian tunnel fire, MI6 at the Doha
Forum, the tanker hit off Fujairah, Gaza's flooded camps, SpiceJet
grounded); the ballot scene gains marble voting drums and the court scene
a "1:17 P.M. CT" clock chip; the Gulf map pins are re-fanned so Riyadh,
Doha, Fujairah, Gaza and Reko Diq no longer touch.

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
image, not a truncated one), file at most 1 MiB, then reads the output back
and confirms it is byte-identical. Two runs write the same bytes.

```sh
node main.ts /output/entry.png
```

The image itself is drawn offline by `generate5.py` (Pillow, DejaVu fonts)
from the audited story list in `stories5.py`; the generator is deterministic
— two runs produce the same PNG bytes (sha256
`e1e18e54c56cbfb8236fb86d6d7f4cf761fc9dd4d659c6b9722e9da5668f6374`).

## License

MIT — see [LICENSE](LICENSE).
