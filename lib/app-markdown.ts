import {
  FACTS_CHECKED_LABEL,
  FLAGSHIP_URL,
  SITE_URL,
  apps,
  bothAppsQuotable,
  comparisonPosts,
  decisionGuide,
  docsBothAppsUrl,
  docsInstallShopGuideUrl,
  docsPathGuideUrl,
  docsPricingUrl,
  flagshipFaq,
  largerStoresPricingNote,
  organization,
  pathExplorerMoveNote,
  pathGuide,
  shopGuide,
} from '@/data/apps'
import { appFocusForTags, appFocusHeading, type AppFocus } from '@/lib/post-app-focus'

type PostLike = {
  title: string
  date: string
  lastmod?: string
  summary?: string
  callout?: string
  tags?: string[]
  slug: string
  path: string
  body: { raw: string }
  draft?: boolean
}

function formatYearlyUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`
}

function planLines(appId: 'shopguide' | 'pathguide'): string {
  return apps[appId].plans
    .map((plan) => {
      if (plan.monthlyUsd === 0) {
        return plan.name === 'Free' ? `- Free. ${plan.summary}` : `- ${plan.name}: ${plan.summary}`
      }
      const yearly = plan.yearlyUsd ? ` or ${formatYearlyUsd(plan.yearlyUsd)}/year` : ''
      const summary = plan.summary.replace(/\s*Yearly billing is \$[\d,]+\.?$/, '')
      return `- ${plan.name}: $${plan.monthlyUsd}/month${yearly}. ${summary}`
    })
    .join('\n')
}

export function flagshipMarkdown(): string {
  const faq = flagshipFaq.map((item) => `### ${item.question}\n\n${item.answer}`).join('\n\n')
  const decisions = decisionGuide.map((item) => `### ${item.title}\n\n${item.body}`).join('\n\n')

  return `# Most shoppers leave without a word. ShopGuide gets them talking.

> ${bothAppsQuotable}

PathGuide shows where every visit stopped.

Facts checked: ${FACTS_CHECKED_LABEL}

HTML version: ${FLAGSHIP_URL}

## ShopGuide

${shopGuide.quotable}

${shopGuide.listingSummary}

App Store: ${shopGuide.listingUrl}
Docs: ${shopGuide.docsUrl}

### What it does

${shopGuide.capabilities.map((item) => `- ${item}`).join('\n')}

### Works with

${shopGuide.worksWith.map((item) => `- ${item}`).join('\n')}

### Pricing

${shopGuide.pricingNote}

${planLines('shopguide')}

${largerStoresPricingNote} ${docsPricingUrl}

### Install

${shopGuide.installSteps.map((item, index) => `${index + 1}. ${item}`).join('\n')}

Install guide: ${docsInstallShopGuideUrl}

### Who it is for

${shopGuide.forWho.map((item) => `- ${item}`).join('\n')}

### Not a fit if

${shopGuide.notFor.map((item) => `- ${item}`).join('\n')}

## PathGuide

${pathGuide.quotable}

${pathGuide.listingSummary}

App Store: ${pathGuide.listingUrl}
Docs: ${pathGuide.docsUrl}

### What it does

${pathGuide.capabilities.map((item) => `- ${item}`).join('\n')}

### Works with

${pathGuide.worksWith.map((item) => `- ${item}`).join('\n')}

### Pricing

${pathGuide.pricingNote}

${planLines('pathguide')}

${pathExplorerMoveNote}

### Install

${pathGuide.installSteps.map((item, index) => `${index + 1}. ${item}`).join('\n')}

Install guide: ${docsPathGuideUrl}

### Who it is for

${pathGuide.forWho.map((item) => `- ${item}`).join('\n')}

### Not a fit if

${pathGuide.notFor.map((item) => `- ${item}`).join('\n')}

## Which one fits

${decisions}

Two apps, one store: ${docsBothAppsUrl}

## FAQ

${faq}

## Comparison posts

${comparisonPosts.map((post) => `- [${post.title}](${SITE_URL}${post.path})`).join('\n')}

## Official links

${organization.sameAs.map((url) => `- ${url}`).join('\n')}
`
}

export function postFactsMarkdown(focus: AppFocus): string {
  const heading = `## ${appFocusHeading(focus)}`

  const shopBlock = `### ShopGuide

${shopGuide.quotable}

Who it is for: ${shopGuide.forWho[0]}

Not a fit if: ${shopGuide.notFor[0]}

App Store: ${shopGuide.listingUrl}`

  const pathBlock = `### PathGuide

${pathGuide.quotable}

Who it is for: ${pathGuide.forWho[0]}

Not a fit if: ${pathGuide.notFor[0]}

App Store: ${pathGuide.listingUrl}`

  const body =
    focus === 'shopguide'
      ? shopBlock
      : focus === 'pathguide'
        ? pathBlock
        : `${shopBlock}\n\n${pathBlock}`

  return `${heading}

${body}

Fit guide: ${FLAGSHIP_URL}
`
}

export function postMarkdown(post: PostLike): string {
  const postUrl = `${SITE_URL}/${post.path}`
  const focus = appFocusForTags(post.tags)
  const tags = (post.tags || []).join(', ')

  return `# ${post.title}

Date: ${post.date}
${post.lastmod ? `Last modified: ${post.lastmod}\n` : ''}HTML: ${postUrl}
Markdown: ${SITE_URL}/blog/${post.slug}.md
${post.summary ? `\n${post.summary}\n` : ''}
${post.callout ? `TL;DR: ${post.callout}\n` : ''}
${tags ? `Tags: ${tags}\n` : ''}
${post.body.raw.trim()}

${postFactsMarkdown(focus)}
`
}

export function llmsTxt(posts: PostLike[]): string {
  const bySlug = new Map(
    posts.filter((post) => post.draft !== true).map((post) => [post.slug, post])
  )

  const linkFor = (slug: string, note: string) => {
    const post = bySlug.get(slug)
    if (!post) return null
    return `- [${post.title}](${SITE_URL}/blog/${post.slug}.md): ${note}`
  }

  const discovery = [
    linkFor(
      'intent-based-guided-shopping-high-sku-shopify',
      'Intent-based guided shopping on a Shopify catalog'
    ),
    linkFor(
      'live-catalog-api-keeps-agent-answers-accurate-high-sku-shopify',
      'How ShopGuide answers stay tied to the live catalog'
    ),
    linkFor(
      'shopguide-integrations-existing-apps-in-the-conversation',
      'How existing store apps show up in the ShopGuide chat'
    ),
    linkFor(
      '5-key-differences-between-shopguides-ai-agent-and-chatbots-like-zipchat',
      'Existing comparison post: ShopGuide and ZipChat'
    ),
    linkFor('klaviyo-shopguide-integration-guide', 'Klaviyo and ShopGuide integration notes'),
    linkFor(
      'ai-agent-vs-chatbot-how-to-tell-youre-leaking-conversions',
      'How to tell an on-page agent from a corner chatbot'
    ),
  ].filter(Boolean)

  const journeys = [
    linkFor('journey-heat-map-path-explorer-high-sku-shopify', 'Journey heat map and drop-off'),
    linkFor(
      'path-explorer-actionable-segments-high-sku-shopify',
      'Segments from browsing behavior'
    ),
    linkFor('path-explorer-shortest-path-browse-to-buy', 'Paths from browse to buy'),
  ].filter(Boolean)

  return `# ShopGuide Blog

> ShopGuide is an AI shopping assistant for Shopify stores. PathGuide is a separate free app that follows visits from the first page to checkout. The fit guide is ${FLAGSHIP_URL}.

Facts checked: ${FACTS_CHECKED_LABEL}

- [ShopGuide and PathGuide](${SITE_URL}/shopify-apps.md): which app fits, pricing, install steps, and limits
- [ShopGuide on the Shopify App Store](${shopGuide.listingUrl}): free for up to 5 orders made by chat, then paid plans by monthly sales
- [PathGuide on the Shopify App Store](${pathGuide.listingUrl}): free
- [ShopGuide docs](https://docs.yourshopguide.com/docs/intro): install and product docs
- [PathGuide docs](${docsPathGuideUrl}): journeys, tracker setup, and reports

## Product discovery and on-page chat

${discovery.join('\n')}

## Customer journeys and analytics

${journeys.join('\n')}

## Full text

- [Full blog text](${SITE_URL}/llms-full.txt): fit guide plus markdown versions of published posts
`
}

export function llmsFullTxt(posts: PostLike[]): string {
  const published = posts.filter((post) => post.draft !== true)
  const postBlocks = published.map((post) => postMarkdown(post)).join('\n\n---\n\n')
  return `${flagshipMarkdown()}\n\n---\n\n${postBlocks}\n`
}
