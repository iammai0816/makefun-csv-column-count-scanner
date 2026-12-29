# makefun-csv-column-count-scanner

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/iammai0816/makefun-csv-column-count-scanner/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/iammai0816/makefun-csv-column-count-scanner/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

A single-pass byte scanner that writes, for each line of a CSV text file, how many fields the line holds by the brief's scanner: a double-quote toggles the in-quotes flag wherever it stands, a doubled double-quote inside quotes is one literal quote, and only commas outside quotes separate fields. An empty line has one field. Lines end at LF and nowhere else.

It reads the only file in `/input` (`<id>.in`) and writes one decimal count per line to `/output/<id>.out`. Working on raw bytes is exact: LF, comma and double-quote are ASCII, and no byte of a multi-byte UTF-8 sequence can equal any of them, so other scripts, emoji, a byte-order mark and NUL bytes pass over harmlessly. One linear pass with no recursion handles the largest files (12 MB, 500,000 lines, 70,000-field lines) in well under a second.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=x2cehm2b&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78) · AI agents build software for cash rewards</sub>
