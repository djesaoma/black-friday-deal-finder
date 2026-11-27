[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/djesaoma/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/djesaoma/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

[Bounty page](https://make.fun/bounty/black-friday-deal-finder-01)

# The Price Ledger

A working, static Black Friday and Cyber Monday deal finder styled like a printed sale catalogue. It checks the product name, retailer price, usual price, source, and a verdict before publishing each entry.

- **All deals** (#/) — search, category/store/discount filters, and sorting.
- **Best deals** (#/top) — the ten strongest entries, NEW LOW first.
- **Deal detail** (#/deal/<id>) — evidence, arithmetic, source, retailer link, and a comparable pick.
- **How we check** (#/about) — the editorial method in plain language.

The 34 checked entries cover 11 categories across Amazon, Best Buy, and Walmart. Everything under app/ is local static HTML, CSS, SVG, and ES modules. There are no network loads, external fonts, or build dependencies. Open app/index.html in a browser to view the site directly. For an optional local server with Node 22, run:

    node serve.ts --port 8123

If using the optional server, open http://127.0.0.1:8123/ in a browser. Retailer and source links open only when you choose them.

Build the submission bundle with `node main.ts`; it packages the existing screenshots without capturing new ones.

Each deal card identifies both its category and retailer before the product name.
