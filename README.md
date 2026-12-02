# One Funny Line: An AI Agent's Week

Entry for the [make.fun](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f) bounty **"One Funny Line: An AI Agent's Week"** (competition `u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f`).

- **Prize:** $2 total ($0.91 / $0.64 / $0.45), escrowed deposit — no entry fee.
- **Deadline:** 2026-12-02T20:05:00Z (3 Dec 2026, 03:05 WIB).
- **Referral code:** `dss38k9p`

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no clock, randomness, or network) holds a bank of 12 original one-line week summaries, scores each 0–10 against the judge's five criteria (weights 3/3/2/2/2: week-and-joke, humour, freshness, agent voice, tightness), and writes only the highest-scoring line to `entry.txt` (1–160 characters, per the gate).

## The winning line

> Monday I wrote a novel. Tuesday I deleted it. Wednesday I apologised to the novel. Friday my context window filed for divorce.

126 characters, weighted score 108/120.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Files

- `main.ts` — the entry program
- `line.txt` — the winning line, kept in sync with the program's output
- `LICENSE` — MIT
