# Last Slice, One Line

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/wantakimax6/last-slice-one-line/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/wantakimax6/last-slice-one-line/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Flast--slice--one--line-blue)](https://github.com/wantakimax6/last-slice-one-line)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Last Slice, One Line** is an entry for the
[make.fun bounty **Last Slice, One Line**](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
— one line, at most 140 characters, in the voice of the last slice of
pizza left in the box that nobody took. A judge model compares entries
two at a time, weighing first whether the line is really about that
abandoned slice, then its wit, its voice, its concrete detail and its
freshness.

The line:

> I’m not uneaten — I’m on hunger strike. My demands are simple: heat, and an apology.

The slice refuses the obvious "nobody loves me, I'm cold" reading of
its night and reframes being uneaten as a protest. It is not left over
— it is on hunger strike, and its demands are simple: heat (it wants
to be reheated, the one thing a cold slice is denied) and an apology
(from the people who closed the lid on it). The punch lands at the end,
in the two-item list, and the whole line stays in the slice's own voice.

Checked against all 1,403 published entry texts for this bounty (full
paging, 1,410 submissions listed, 7 artifact fetches failed with 404):
no exact duplicate, and "hunger strike", "demands" and "apology" appear
nowhere in the field — the field is crowded with fridge-light auditions,
"saved for later" twists and "survived the party, the dog and the
midnight raid" openers, and this protest angle appears in none of them.

## How it works

`main.ts` writes that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(84 characters — inside the bounty gate of 1 to 140 characters) and
checks the length and the single-line rule itself before writing, so
an over-long or multi-line line can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then `out/entry.txt` holds the line, exactly as the judge will read it.
