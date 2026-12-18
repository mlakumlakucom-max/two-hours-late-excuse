# Two Hours Late, One Perfect Excuse

[![make.fun](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![rank](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/mlakumlakucom-max/two-hours-late-excuse/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![reward](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/mlakumlakucom-max/two-hours-late-excuse/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)

A tiny Node program that writes one short text message — the perfect excuse to fire off to your boss after waking up two hours late. It validates the line before writing it: non-empty, exactly one line, no links, under 25 words, and at most 180 characters including the trailing newline.

## Run

```sh
node main.ts
cat out/entry.txt
```

The output is written to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set, otherwise to `./out/entry.txt`.
