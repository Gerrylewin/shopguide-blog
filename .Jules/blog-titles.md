# Blog titles

Write the frontmatter `title` the way a person at ShopGuide would say it out loud. Direct, specific, honest. Sam Parr-adjacent: no fluff and no oversell.

The title check (`node ./scripts/check-blog-titles.mjs`) runs on every post in PR Checks and in the Vercel build. A failing title fails the deploy.

## Do not write

- `The 'X' Bottleneck/Crisis/Dilemma: Why N+ SKU [Industry] Shopify Plus Stores Are Switching to...`
- The spec-pair variant: `Gauge and Wire: The Electrical Bottleneck`, `Backset and Handing: Why Door Hardware Shoppers Pick Wrong`
- Large round-number SKU counts: `10,000+`, `50,000+`, `5,000+ SKUs`, `10k`
- `Are Switching to`, `Are Upgrading to`, `Are Moving to`, `Are Ditching ... for`
- One title that stacks `SKU` + `Shopify Plus` + agentic, guided shopping, or shop guide
- Stock hype words: bottleneck, crisis, dilemma, trap, friction, cure, goldmine, pitfall, nightmare, debt, beyond, unlock, eliminate, revolutionize, supercharge, game-changer, seamless
- Em dashes or en dashes
- Invented stats or numbers
- The same opener on post after post

## Do write

- A fresh sentence aimed at the post's real keyword and industry
- About 45-65 characters when that still sounds natural
- Varied openers (`How...`, `Helping...`, `Why...`, a question, a plain statement)

A colon is fine when the title is a real feature or integration, for example `Klaviyo + ShopGuide Integration: ...` or `ShopGuide vs. ZipChat: ...`. Length outside 45-65 does not fail the check. The formula does.

Change only the title. If the body has an H1 that repeats the title, change that H1 too. Leave the slug, date, URL, body, images, and tags alone.

Body copy, summaries, callouts, FAQs, and CTAs have a separate rule in `.Jules/blog-copy.md`. Do not reuse the same `10,000+` catalog-size pitch in the rest of the post. ShopGuide is for stores of all sizes.
