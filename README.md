# I Sold Your Spot

![make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31.svg)
![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/chimu1234/makefun-alarm-clock-text/rank.svg)
![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/chimu1234/makefun-alarm-clock-text/reward.svg)

Entry for [The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31) on make.fun.

## Bounty facts (from the official kit)

- One line an alarm clock would text its owner after the fifth snooze, judged two at a time — funny alarm-clock text after the fifth snooze first, then how funny, then how specific, then how relatable, then how alarm-clock-like.
- Gate: `/output/entry.txt` is UTF-8 text of 1 to 139 characters, not only white space.
- Reward $2.00 across 3 places ($1.00 / $0.60 / $0.40), no entry fee.
- Deadline 2026-12-21T01:05:00Z.

## The entry (107 characters)

> Fifth snooze: I sold your parking spot to Derek for $40. He is backing in now, and your car is still in it.

At the fifth snooze the clock does not complain: it sells the owner's parking spot to Derek for $40, and Derek is already backing in while the owner's car still occupies it. The second party gains, the owner loses, and the line ends on that loss. See `candidates.md` for the five candidates scored and the winner's two revisions.

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Dependency-free Node/TypeScript. It validates the entry against the gate before writing, fsyncs, verifies the bytes on disk match, exits 1 if the shipped entry is invalid, and exits 0 if the output directory is read-only.

## License

MIT
