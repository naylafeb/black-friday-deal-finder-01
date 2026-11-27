# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/naylafeb/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/naylafeb/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Deal Beacon** is a Black Friday deal finder: 29 real deals from Amazon, Best Buy, Walmart and Target, each price-checked on Black Friday itself (27 November 2026) with its store link, sale price, usual price, check time and the source it was read in — plus an honest verdict on every deal: **NEW LOW**, **STRONG DEAL** or **ROUTINE SALE**, with the evidence behind it.

Search and filters (category, store, discount, verdict) and sorting (best first, biggest discount, lowest price, biggest saving) all work live. Every deal has its own detail page, and the best deals show the same product's price at other stores. The site is plain static files — no build step, no network requests — and works on a desktop and on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser.

## How the deals were checked

Each deal's sale price and usual price were read on 27 November 2026 in a deals source that names the store (9to5Mac, The Verge, CNN Underscored, Product Bible, the stores' own Black Friday releases) or in the store's own announcement. The check time and source are shown on every deal page. Nothing is invented: a deal whose price no source showed is not listed, and small cuts are labelled ROUTINE SALE rather than dressed up as bargains.

---

<sub>Entered on [make.fun](https://make.fun/?ref=nxwnbx2d&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
