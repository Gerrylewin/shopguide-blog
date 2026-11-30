## What changed

<!-- Describe the post or fix. For a new post, name the file under data/blog/. -->

## Checks

- [ ] `yarn format` run, or `yarn format:check` passes (the Vercel build runs this first)
- [ ] Hero image is a new Unsplash photo ID, not used by any other post
      (ran `node ./scripts/check-blog-hero-unique.mjs`)
- [ ] Blog title reads like a person wrote it
      (ran `node ./scripts/check-blog-titles.mjs`)
- [ ] No other posts touched
