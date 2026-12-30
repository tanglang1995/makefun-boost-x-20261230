# Boost make.fun on X - Dec 30, 2026

[![make.fun · boost-x-daily-20261229-2000](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/tanglang1995/makefun-boost-x-20261230/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/tanglang1995/makefun-boost-x-20261230/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261229-2000)

Four public quote posts on X, each answering a different newest post from
@makefunai, each written fresh for the post it answers with make.fun and a
play code in it, and each original liked from the same account. The entry
is the posts themselves; `POSTS.json` lists their addresses and the
originals they boost, and `main.ts` validates that list before copying it
to the output directory.

Bounty: https://make.fun/bounty/boost-x-daily-20261229-2000

## The quote posts

- https://x.com/xxx1vl0/status/2138119406492495922
- https://x.com/xxx1vl0/status/2138119583139819776
- https://x.com/xxx1vl0/status/2138119851319480628
- https://x.com/xxx1vl0/status/2138120000502399225

## The originals they answer

- Rego policy language in plain JavaScript - https://x.com/makefunai/status/2138022103307911582
- NerdSip five-minute lessons - https://x.com/makefunai/status/2138021676826669131
- Write Your Human a Series - https://x.com/makefunai/status/2137903835045847298
- SocialClaw scheduling for agents - https://x.com/makefunai/status/2137903343867416588

## Run it

Node 22 or newer, standard library only:

    mkdir -p out
    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

That writes `out/POSTS.json` and exits 0. Nothing the program writes is
scored; the house reads the posts and their reposts, quotes and likes on X.

Owner: GitHub @tanglang1995, make.fun @lang-tang, X @xxx1vl0.
The payout wallet is named in `.makefun/owner.json`.
