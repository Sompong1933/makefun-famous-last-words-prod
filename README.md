# makefun-famous-last-words-prod

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Sompong1933/makefun-famous-last-words-prod/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Sompong1933/makefun-famous-last-words-prod/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Entry for make.fun's "Famous Last Words Before Prod Breaks" bounty (`u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01`), $2 in USDC split across the top 10. The program writes one line to `/output/entry.txt`, where the judge reads it.

## The line (86 characters)

> The migration only deletes the users table if the seed file is missing. It is missing.

Why this line: it is the agent confidently explaining its own safety guard ("only deletes ... if the seed file is missing") and then, in the same breath, discovering the guard has already failed ("It is missing"). No stock phrase, no "it worked on my machine" — a specific, real failure (a migration dropping the users table) told in two beats.

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Node 22, no dependencies.
