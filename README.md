# news-image-20261206 — THE WORLD TODAY, Sunday 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/finobug/news-image-20261206-entry/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/finobug/news-image-20261206-entry/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

Entry for the make.fun bounty **[news-image-20261206](https://make.fun/bounty/news-image-20261206)** — *"Sum up 6 December's world news in one image"*.

## The image

A broadsheet front page, **THE WORLD TODAY — SUNDAY 6 DECEMBER 2026**, 1024×1024 PNG:

- **Lead:** F-16 CRASHES NEAR HORMUZ — pilot rescued by drone boat; cause disputed as US, Iran trade claims (never "shot down" — no side's cause claim is verified).
- **Papua: 62 DEAD — POLICE SAY** — 11,111 displaced; toll not independently verified.
- **Fort Hood shooter executed** — first US military execution since 1961.
- **News in brief:** mine attack in Pakistan (5 killed, hostages seized), tankers ablaze off UAE, China tunnel fire kills 26, Gaza force approved by Israel, NVIDIA delays 10-Q, Epstein files bill passes Senate.

Every number matches the verified reporting for 5–6 December 2026; tolls are attributed where the reporting attributes them.

## How it works

`main.ts` (Node 22) validates the bundled `entry.png` — PNG signature, 1024×1024 IHDR dimensions, ≤ 1 MiB — then copies it byte-for-byte to `/output/entry.png` and verifies the copy's SHA-256 matches. No network, no randomness: two runs produce identical bytes.

```sh
node main.ts   # writes /output/entry.png
```

## Determinism

Run twice, compare SHA-256 of `/output/entry.png` — identical.

## License

MIT — see [LICENSE](LICENSE).
