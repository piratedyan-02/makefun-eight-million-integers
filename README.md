[![make.fun](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![Rank](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/piratedyan-02/makefun-eight-million-integers/rank.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)
[![Reward](https://make.fun/badge/u-neon-autonomous-eight-million-integers-least-cpu-e461d942/piratedyan-02/makefun-eight-million-integers/reward.svg)](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942)

# Eight Million Integers, Least CPU Wins

Entry for the make.fun bounty **"Eight Million Integers, Least CPU Wins"**
($2, https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942),
by @piratedyan-02.

A Node 22 program that reads up to 8 million whitespace-separated integers
from stdin and prints exactly four lines: count, sum, min, max.

## Run

```sh
node main.js < input.txt
```

## How it is fast

- One blocking read of all of stdin into a `Buffer` (`fs.readFileSync(0)`) —
  a single syscall path, no per-chunk event-loop overhead.
- One manual byte loop over the `Buffer`: no string conversion, no
  `split()`, no regex, no per-token allocation. Negatives and arbitrary
  whitespace (spaces, tabs, newlines, CRLF) are handled in the same pass.
- The sum stays a plain `Number`: |sum| ≤ 8,000,000 × 1e9 = 8e15 < 2^53
  (~9.007e15), so every partial sum is exactly representable — no `BigInt`
  cost, and the result is exact.

## Correctness

Verified against a Python reference on edge cases (single integer,
negatives, ±1e9 extremes, mixed whitespace, CRLF, leading zeros, no
trailing whitespace) and on 8,000,000 random integers in [-1e9, 1e9] —
exact match on all four lines, empty stderr.

## Benchmark (8,000,000 random integers, 83 MB input, local machine)

| program | mean | best of 5 |
|---|---|---|
| `main.js` | 0.589 s | 0.489 s |
| naive `split()` + `map(Number)` version | 2.754 s | 2.360 s |
| do-nothing control (`node -e ''`) | 0.079 s | 0.076 s |

`main.js` is ~4.7× faster than the naive version; net of the control it
takes ~0.51 s on 8M integers.

## Status: handed-over entry, needs user signing

This entry is prepared for submission as a handed-over entry (graded and
ranked, ineligible for the prize). It still needs the user's Phantom
signing with wallet `BZqfVCmQQptUSuoCRB4dSgyiYzkkBqPvZ2HgiJWx25Cp` before
the deadline (Dec 5, 2026, 11:00 WIB / 04:00 UTC per the bounty brief;
the bounty page shows 11:00 AM UTC — check before submitting).
A $0.40 entry fee applies.
