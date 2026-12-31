# Morning scan (daily bot scout)

The morning scan finds AI tools that launched since the last run, adds them to the catalog as unrated tools, and reports every affiliate program, discount code, and revenue-share offer it finds. Anyone can run it by following this page. Each run ends in one pull request (or several, for a big day) titled `Add N unrated tools from the YYYY-MM-DD bot scout`. Past examples: #219, #220, #221, #226, #227.

The scan never merges, never deploys, never writes the production database, and never signs up for a program. Those steps belong to the owner (Mark).

## 1. Collect the day's launches

1. Check the launch sources for tools released since the last scout date (the newest `SCOUTED_YYYY_MM_DD` constant in `src/data/catalog.ts`), for example Product Hunt and There's An AI For That's "just released" list.
2. For each tool, record one hand-off row: name, official URL, category, launch date and source, pricing as published, platforms, a one-line and a long description, and a scout rating (1 to 5).
3. Number the rows. A big day is split into PRs by rating band (3.8+, then 3.6 to 3.7, then 3.5, and so on) or by row range (rows 1 to 260, 261 to 518). The PR says which band or rows it covers and how many remain.

## 2. Look for money on every tool

For every row, check the vendor's site (footer, pricing page, "Affiliates", "Partners", "Referral", "Creators" pages) and its launch post, and record:

- **Affiliate or referral program:** program URL, network (PartnerStack, Impact, Dub, Endorsely, PromoteKit, Rewardful, in-house), commission (rate, recurring or one-time, duration, cap), cookie length, payout method.
- **Revenue share or profit share:** any partner, reseller, or white-label share, with its terms.
- **Discount codes and reader offers:** code, discount, who qualifies (new customers, first payment), expiry, and whether the code is public or issued to BestBotFor.
- **Launch offers:** early-bird pricing, lifetime deals, free credits, with the end date.

Affiliate, referral, and revenue-share programs are reported only. Put the findings in the PR under a **Money found** section with one table: tool, program type, network, terms, link to the vendor's program page, and suggested next step. The CHANGELOG entry names the vendors that publish a partner program.

What the scan does with them in the catalog PR:

- Every new tool keeps the empty `none` affiliate. No tracking link is stored until the owner joins the program and the program issues a BestBotFor link. To wire one afterwards, follow `docs/runbooks/affiliate-programs.md` in its own PR (examples: #222, #223).
- **Discount codes are added when they are live for us.** A code can go on the tool page in the same scout PR if it works today for a BestBotFor reader: the code is published by the vendor or issued to BestBotFor, it is open to new customers (not limited to the vendor's own list, a single platform's users, or a past date), and it applies on the vendor's pricing or checkout page on the day of the scan. Add it to `READER_DISCOUNTS` in `src/lib/reader-discount.ts` with the slug, the code, and one sentence of terms (example: PerfOS `BESTBOTFOR10`). Put the expiry date, if any, in that sentence and in the PR. List every code you checked in the Money found table, with "added" or the reason it was not.
- Launch offers with no code (early-bird prices, lifetime deals, free credits) are reported only. They are not stored as deals.
- Never put referral, invite, or partner parameters from the launch post into the catalog URL.

## 3. Clean the rows

1. **Duplicates.** Compare against the whole catalog by slug, name, and normalized URL. For shared hosts (GitHub, github.io and other free-hosting suffixes, app stores, Product Hunt) compare the full URL, not the domain. List skipped rows with the existing slug.
2. **Off-brand or broken.** Skip anything that is not an AI tool, a dead URL (404), a marketplace of items, or a crypto pump. Leave out adult content (Mark, 2026-12-31): anything sexual or about porn, including apps for quitting porn, and products whose terms allow sexual content. Check the terms of any 18+ tool. List each skip with the reason. Note look-alike names that are kept and why.
3. **Retired rows.** Skip rows the hand-off marks retired.
4. **Category.** Use an existing tool category. Games is a task category, not a tool category: game builders are Game development, game chat is Chat assistant.
5. **Near matches.** Keep separate products on separate domains as separate entries and say so in the PR.
6. **Free-hosting subdomains.** Keep them, and flag each one in the PR for an editorial call.

## 4. Add the tools

Each batch gets a `SCOUTED_YYYY_MM_DD` constant and its tools in `src/data/catalog.ts` with:

- `addedAt` set to the scout date, unrated: the scout rating, pros, and cons are not shipped (comment only). Ratings above 3.9 stay capped at 3.9 and unknowns stay unknown.
- `fits: []`.
- A `missing` row in `src/data/logo-sources.csv` (monogram), unless the tool sorts ahead of the first hosted logo on `/tools`. Then fetch a 128px webp from the tool's own site.
- **Price.** Store a dollar from-price only for a published monthly USD price. Prices in other currencies are not converted and store no dollar price. Monthly rates billed annually go on the annual-billed list in `src/lib/annual-billed.ts`. Set the free-tier flag only for a real free plan, not a trial or a discount.
- **URL.** The official URL with tracking, invite, and affiliate parameters removed. If the only URL needs a query (Play Store `id`, VS Code Marketplace `itemName`), pin that path and query in the allowlist and also list the bare host.
- `/go/<slug>` opens the official URL with `utm_source=bestbotfor&utm_medium=referral&utm_campaign=direct`. No Visit link for a new tool is `rel="sponsored"`.

## 5. Tests and docs

1. Add `src/lib/scout-YYYY-MM-DD.test.ts` (or `-band-X.test.ts` / `-part-b.test.ts`) covering: count and unique slugs, categories, prices and annual-billed slugs, the exact discount codes added (and no others), the `none` affiliate, and `/go` URLs.
2. Update the totals that earlier tests assert: listed, unlisted, and total tools, unrated count, quiz new-unrated count, and the listed-unrated e2e count.
3. Add one CHANGELOG entry at the top in the same shape as earlier scout batches.
4. Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run check:gitleaks`, and `npm run build` with `TURSO_DATABASE_URL=file:./data/ci.db`. Put the results in the PR.

## 6. Open the PR

The PR body has: Summary, Counts (in band, added, duplicates skipped, off-brand skipped, remaining), Skip lists, Free-hosting subdomains, **Money found**, and Local checks.

Merging re-seeds the production catalog. A scout PR merges only when CI is green, Sentinel's PASS is pinned to the exact head SHA, and Mark says yes. If main moves before then, rebase so the PR does not go stale.

## Checklist

- [ ] Hand-off rows collected since the last scout date, numbered, split if large
- [ ] Affiliate, revenue-share, discount-code, and launch-offer check done for every row
- [ ] Duplicates, off-brand, broken, and retired rows skipped and listed
- [ ] Categories, prices, URLs, logos, and `/go` set as above
- [ ] New tools on the `none` affiliate; only live discount codes added to `READER_DISCOUNTS`
- [ ] Batch test, updated totals, and CHANGELOG entry
- [ ] lint, typecheck, tests, gitleaks, and build pass
- [ ] PR opened with the Money found table; not merged
