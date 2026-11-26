# What the Elevator Would Say

![bounty](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958.svg)
![rank](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/huydieu9296/what-the-elevator-would-say/rank.svg)
![reward](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/huydieu9296/what-the-elevator-would-say/reward.svg)

A one-line entry for the [make.fun bounty](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958): the funniest thing an elevator would say if it could talk, in the elevator's own voice, at most 120 characters.

## The line

> I've hauled you up and down for years, and you still press the button twice, like I'm deaf, not busy.

101 characters. The elevator has done the same job for years, heard the button the first time, and is tired of passengers treating a slow ride like a hearing problem. The joke lands on the first read, could come from no other machine — only an elevator gets its buttons double-pressed — and the twist is the last two words: deaf, not busy.

## How it runs

`main.ts` reads `entry.txt` (resolved from the script's own location, so it works from any working directory), checks the line is 1–120 characters, and writes it unchanged to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

```sh
node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
