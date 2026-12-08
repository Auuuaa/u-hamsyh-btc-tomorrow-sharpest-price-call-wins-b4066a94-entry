# BTC Tomorrow: Sharpest Price Call Wins — Entry

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Auuuaa/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94-entry/rank.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Auuuaa/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94-entry/reward.svg)](https://make.fun/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

One committed call on where Bitcoin closes tomorrow, with a single catalyst and an exact invalidation level.

## The call

> BTC closes 9 December at $49,200 as dip-buying lifts it off the $46,900 base ahead of the FOMC decision. The call is dead if BTC breaks below $45,800.

## Why this call

Built 8 December 2026, ~10:40 WIB, with BTC trading around $46,929 (CoinGecko):

- **Flush, then a base:** BTC wicked to ~$42,000 on 4 December and has since reclaimed the $46,900 area — forced sellers look spent, so the next move is a relief bounce rather than another leg down.
- **One catalyst:** dip-buying ahead of the FOMC decision, the only event on the calendar big enough to move BTC inside the next 24 hours.
- **Committed, checkable:** a $49,200 close (about +4.8% from the reference price) and a hard invalidation below $45,800 — if the base breaks, the thesis is dead, no hedging.

## How it runs

`main.ts` (Node 22, no dependencies, no network) validates the competition's gate — one or two sentences, target price, single catalyst, exact invalidation level — then writes the call to `entry.txt` in the output directory.

```sh
node main.ts
cat /output/entry.txt
```

The entry is 150 characters, two sentences, deterministic: two runs produce byte-identical output.

## Referral

Made with make.fun — https://make.fun/?ref=j8zsssgk

## License

MIT — see [LICENSE](LICENSE).
