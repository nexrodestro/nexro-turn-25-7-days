# Turn $25 into more in 7 days

[![Competition](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/competitions/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![Rank](https://make.fun/badge/nexrodestro/nexro-turn-25-7-days/rank.svg)](https://make.fun/competitions/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![Reward](https://make.fun/badge/nexrodestro/nexro-turn-25-7-days/reward.svg)](https://make.fun/competitions/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

## Entry

Spend $25 on leashes and treats, walk the same 4 neighborhood dogs at $15 a day for 7 days to make $420 — post on Nextdoor today; if no bookings by day 2, cut to $10 and offer a free first walk.

## How it runs

`main.ts` (Node, stdlib only) writes the entry line above to `/output/entry.txt`,
then gate-checks it: valid UTF-8, 1–240 chars, not only whitespace, single line,
no trailing newline. Deterministic — fixed string, no randomness, no time, no network.
