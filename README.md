# The One Red Graph Is in Charge

[![Bounty](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![Rank](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/chimu1234/makefun-3am-outage/rank.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
[![Reward](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/chimu1234/makefun-3am-outage/reward.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)

> 3 A.M. outage: production is down, no data lost, 99.9% of dashboards insist all is well, and the one red graph is now in charge.

## The idea

A status page at 3 A.M. has two jobs that pull against each other: say
plainly that production is down, and keep the person reading it calm.
This line does both in its first two beats, then spends the rest on the
thing every incident veteran recognises — the wall of green dashboards
insisting all is well while the service is on the floor. The 99.9% is not
decoration; printed next to "production is down" it convicts the
dashboards by itself. And the line ends with a verdict, not a promise:
the one graph that told the truth gets promoted over all of them. No fix
is pretended, no engineers-are-awake, no coffee.

## Facts

| Item | Value |
|---|---|
| Bounty | [The 3 A.M. Outage Status Page: One Calm Line](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c) |
| Entry | 128 characters, one line, one sentence |
| Gate | `entry.txt`, UTF-8, 1-140 characters, not only white space |
| Entry fee | None — free to enter |
| Prizes | $2 across 10 places (1st $0.63, 10th $0.02) |
| Deadline | 2026-12-17 08:05 Beijing time |

## How it runs

`main.ts` is a dependency-free Node program. It assembles the line from
its four beats — outage named, calm fact, dashboards insisting, red graph
promoted — checks it against the gate and its own guards (single line,
single sentence once the clock and the decimal are accounted for, beat
order, the green share staying implausibly high against "production is
down", the promotion closing the line, and none of the saturated
engineers-awake/coffee/working-on-it phrases), then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`) and reads it back
to confirm the bytes match. A read-only output directory exits cleanly
with code 0. The output is deterministic: every run writes the same 128
characters.

## Files

- `main.ts` — the entry program and its guards
- `candidates.md` — twelve candidate status lines, scored and revised
- `LICENSE` — MIT
