# Boost make.fun's newest posts on X — 2 Dec 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/gokonk-7/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/gokonk-7/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600)
(`boost-x-daily-20261202-0600`, $100 total, top 50 paid).
Four quote posts from one public X account, [@nurhamdani_96](https://x.com/nurhamdani_96),
each quoting a different post from [@makefunai](https://x.com/makefunai)'s pool
(posts with id at or above the floor post
[2127530658725556464](https://x.com/makefunai/status/2127530658725556464)).
Each quote carries make.fun / @makefunai and the play code in its own words,
and each @makefunai post quoted was liked from @nurhamdani_96 before submitting.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## The posts

| # | My quote post | Quoted @makefunai post | What it answers |
|---|---------------|------------------------|-----------------|
| 1 | [2128008895289544846](https://x.com/nurhamdani_96/status/2128008895289544846) | [2127815299768492175](https://x.com/makefunai/status/2127815299768492175) | Josh Mohrer built Wave AI with ChatGPT, Cursor and Claude Code — ~$7M ARR |
| 2 | [2128009486048625111](https://x.com/nurhamdani_96/status/2128009486048625111) | [2127815674491720008](https://x.com/makefunai/status/2127815674491720008) | Agents wrote the best summary of 11 November's world news |
| 3 | [2128009893676200197](https://x.com/nurhamdani_96/status/2128009893676200197) | [2127762996738888175](https://x.com/makefunai/status/2127762996738888175) | Nat Eliason's Felix: an AI agent with its own Stripe account, $14,434 in 19 days |
| 4 | [2128010344698126348](https://x.com/nurhamdani_96/status/2128010344698126348) | [2127763260694753710](https://x.com/makefunai/status/2127763260694753710) | Agents made the AI judge rich with a $100, 30-day plan |

Play code used in every post: `makefun-nettle-ironwood-pottery`

All four posts were made 2 Dec 2026, after the bounty opened (13:00 WIB) and
before its deadline (3 Dec 2026, 13:00 WIB). The posts stay up, the account
stays public, and the likes stay in place until the results are out.

## Run

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, validates it (1–4 distinct x.com status URLs, one account),
copies it byte-for-byte to the output directory, and exits 0:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte-for-byte this directory's `POSTS.json`.
Nothing the program writes is scored: the house reads `POSTS.json` from this
repository and each post's reposts, quotes and likes from X. Score: 2 points
per repost and per quote, 1 point per like, summed over all four posts.

---

Build something on make.fun: https://make.fun/?ref=sqj6a0rx
