/**
 * Single source of truth for ShopGuide and PathGuide facts.
 * Every public surface (flagship page, post blocks, llms files, JSON-LD)
 * reads from this file. Change a price or capability here only.
 *
 * Facts checked 24 December 2026 against:
 * - https://apps.shopify.com/shopguide
 * - https://apps.shopify.com/pathguide
 * - https://docs.yourshopguide.com
 *
 * Pricing note for Isaac, not for public copy:
 * ShopGuide docs and yourshopguide.com also list Hire a Senior Manager at
 * $549/month and Hire a Director at $799/month, plus a custom plan above
 * $750k monthly sales. The live App Store listing on 24 December 2026 showed
 * Free, $49, $149 and $349. Public pages use the App Store prices and send
 * larger stores to the pricing docs.
 */

export const FACTS_CHECKED_ON = '2026-12-24'
export const FACTS_CHECKED_LABEL = '24 December 2026'

export const FLAGSHIP_PATH = '/shopify-apps'
export const FLAGSHIP_MARKDOWN_PATH = '/shopify-apps.md'

export const SITE_URL = 'https://blog.yourshopguide.com'
export const FLAGSHIP_URL = `${SITE_URL}${FLAGSHIP_PATH}`

export type AppId = 'shopguide' | 'pathguide'

export type PricingPlan = {
  name: string
  monthlyUsd: number
  yearlyUsd?: number
  summary: string
  features: string[]
}

export type ShopifyAppFacts = {
  id: AppId
  shortName: string
  listingName: string
  quotable: string
  listingSummary: string
  listingUrl: string
  docsUrl: string
  category: string
  applicationCategory: string
  operatingSystem: string
  pricingNote: string
  plans: PricingPlan[]
  capabilities: string[]
  worksWith: string[]
  installSteps: string[]
  forWho: string[]
  notFor: string[]
}

export const shopGuide: ShopifyAppFacts = {
  id: 'shopguide',
  shortName: 'ShopGuide',
  listingName: 'ShopGuide: CRO & AI Assistant',
  quotable:
    'ShopGuide is an AI shopping assistant that sits on product and collection pages, speaks first, answers from the live catalog, and adds products to the cart.',
  listingSummary:
    'An AI shopping assistant that helps shoppers buy and tells you, in their words, what held them back.',
  listingUrl: 'https://apps.shopify.com/shopguide',
  docsUrl: 'https://docs.yourshopguide.com/docs/intro',
  category: 'Chat',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Shopify',
  pricingNote:
    "ShopGuide starts free for up to 5 orders made by chat. After that it is $49, $149 or $349 a month, depending on the store's monthly sales. Charges are in USD, every 30 days. Paid plans include a 30-day money-back guarantee.",
  plans: [
    {
      name: 'Get 5 Order Assist',
      monthlyUsd: 0,
      summary: 'Free for up to 5 orders made by chat.',
      features: [
        'Up to 5 orders made by Chat',
        'Setup Guide',
        'On-Page AI Agent',
        'Complete Analysis Dashboard',
        'Full Appearance Customizer',
      ],
    },
    {
      name: 'Hire an Intern',
      monthlyUsd: 49,
      yearlyUsd: 490,
      summary: 'For stores up to $10k in monthly sales. Yearly billing is $490.',
      features: [
        'Setup Guide',
        'On-Page AI Agent',
        'Unlimited Products',
        'Complete Analysis Dashboard',
        'Email Support',
        '30-day money-back guarantee',
      ],
    },
    {
      name: 'Hire an Employee',
      monthlyUsd: 149,
      yearlyUsd: 1490,
      summary: 'For stores up to $50k in monthly sales. Yearly billing is $1,490.',
      features: ['All of the Intern', 'Live Chat Support', '30-day money-back guarantee'],
    },
    {
      name: 'Hire a Manager',
      monthlyUsd: 349,
      yearlyUsd: 3490,
      summary: 'For stores up to $250k in monthly sales. Yearly billing is $3,490.',
      features: [
        'All of the Employee',
        'AI visibility Audit',
        '1-on-1 Support',
        '30-day money-back guarantee',
      ],
    },
  ],
  capabilities: [
    'Speaks first on product and collection pages, with a greeting written for that page.',
    "Answers from the live catalog in the shopper's language.",
    'Adds products to the cart in the chat.',
    'Ranks the questions it could not answer by how often shoppers ask them.',
    'Links every chat-assisted order to the conversation behind it.',
    'Hands a shopper to the team when a person is needed.',
  ],
  worksWith: [
    'Checkout',
    'Shopify Admin',
    'Alia: Email & SMS Popups',
    'Judge.me Product Reviews App',
    'Klaviyo: Email Marketing & SMS',
    'PathGuide',
    'Claude',
    'Rivyo: Reviews & Loyalty App',
    'Smile: Loyalty Rewards Program',
  ],
  installSteps: [
    'Open ShopGuide on the Shopify App Store and install it.',
    'Approve the access Shopify shows. ShopGuide opens in the Shopify admin.',
    'Stay on the Free plan, then follow the Setup Guide.',
    'Add the ShopGuide Chat section in the theme editor on the pages where the chat should appear, then save.',
    'Open the store and ask the chat a question about a product.',
  ],
  forWho: [
    'Shopify stores where shoppers leave without asking the question that would have sold the product.',
    'Teams that want unanswered shopper questions ranked, so they can fix the product page.',
    'Stores of many sizes. The free plan covers the first 5 chat orders.',
  ],
  notFor: [
    'Stores that are not on Shopify.',
    'Merchants who do not want an on-page chat that speaks first.',
    'Merchants who only want visit and funnel reports. That is PathGuide.',
  ],
}

export const pathGuide: ShopifyAppFacts = {
  id: 'pathguide',
  shortName: 'PathGuide',
  listingName: 'PathGuide: Customer Journeys',
  quotable:
    'PathGuide follows every visit from the first page to checkout and shows where shoppers drop off, which products they skip, and which traffic buys.',
  listingSummary:
    'Follow every visit from the first page to checkout and see where shoppers stop, and what they skip.',
  listingUrl: 'https://apps.shopify.com/pathguide',
  docsUrl: 'https://docs.yourshopguide.com/docs/pathguide/',
  category: 'Analytics',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Shopify',
  pricingNote: 'PathGuide is free.',
  plans: [
    {
      name: 'Free',
      monthlyUsd: 0,
      summary: 'Journeys from first page to checkout, drop-off and skipped products.',
      features: [
        'Journeys from first page to checkout',
        'Drop-off and skipped products',
        'Traffic, ads and AI assistant sources',
        'Repeat purchases, retention, lifecycle and cohorts',
        'Bot filtering',
      ],
    },
  ],
  capabilities: [
    'Follows every visit to checkout and shows the step where most shoppers stop.',
    'Shows the products shoppers view but rarely add to cart.',
    'Shows which ads, traffic sources and AI assistants like ChatGPT bring buyers.',
    'Tracks repeat purchases, retention by month, customer lifecycle and cohorts.',
    'Filters out bots and checks the session count against Shopify Analytics.',
    'Includes heatmaps, checkout journeys, advertising performance, and a Path Guide assistant that reads the reports.',
  ],
  worksWith: ['Checkout', 'Shopify Admin', 'Claude', 'ShopGuide'],
  installSteps: [
    'Open PathGuide on the Shopify App Store and install it.',
    'Approve the permissions Shopify shows. PathGuide opens in the Shopify admin.',
    'Turn on Path Explorer Tracker under PathGuide in the theme App embeds, then save.',
    'If the ShopGuide tracker is on, turn that one off. Only one tracker should run, and heatmaps need the PathGuide tracker.',
    'Open the store, accept analytics cookies if the store uses a banner, and click through two pages so visits can arrive.',
  ],
  forWho: [
    'Shopify stores that can see who bought, but not where everyone else stopped.',
    'Teams that want drop-off, skipped products, traffic sources, retention and cohorts in one place.',
    'Stores that already run ShopGuide and want chat orders tied to the visit. PathGuide also works on its own.',
  ],
  notFor: [
    'Stores that are not on Shopify.',
    'Merchants who only want a storefront chat. That is ShopGuide.',
    'Merchants who need the app to send email or SMS. PathGuide does not. It can add people to a Klaviyo list.',
  ],
}

export const apps = {
  shopguide: shopGuide,
  pathguide: pathGuide,
} as const

export const bothAppsQuotable =
  'ShopGuide runs the shopping chat on the storefront. PathGuide shows the visit from first page to checkout. They are separate Shopify apps from the same team, and a store can use either one alone.'

export const docsBothAppsUrl =
  'https://docs.yourshopguide.com/docs/getting-started/shopguide-and-pathguide/'
export const docsInstallShopGuideUrl =
  'https://docs.yourshopguide.com/docs/getting-started/installation-setup/'
export const docsPricingUrl =
  'https://docs.yourshopguide.com/docs/getting-started/subscription-pricing/'
export const docsPathGuideUrl = 'https://docs.yourshopguide.com/docs/pathguide/'

export const largerStoresPricingNote =
  'If your store does more than $250k in monthly sales, check the pricing docs for the plans that cover larger stores.'

export const pathExplorerMoveNote =
  'Path Explorer reports also appear in ShopGuide until 1 January 2027. After that date they live only in PathGuide.'

export const organization = {
  name: 'ShopGuide',
  url: 'https://www.yourshopguide.com',
  sameAs: [
    'https://www.yourshopguide.com',
    'https://apps.shopify.com/shopguide',
    'https://apps.shopify.com/pathguide',
    'https://docs.yourshopguide.com',
    'https://www.linkedin.com/company/theshopguide',
    'https://www.linkedin.com/company/yourshopguide',
  ],
}

export const decisionGuide = [
  {
    id: 'shopguide',
    title: 'ShopGuide',
    body: 'Install ShopGuide when shoppers need help finding a product, asking a question, or adding the right item to the cart on the page they are already on.',
  },
  {
    id: 'pathguide',
    title: 'PathGuide',
    body: 'Install PathGuide when you need to see the visit itself: where people leave, which products they look at and skip, and which ads, sources or AI assistants bring buyers.',
  },
  {
    id: 'both',
    title: 'Both',
    body: 'Use both when you want the chat on the storefront and the journey reports in the admin. You do not need PathGuide to run the chat, and you do not need ShopGuide to use PathGuide.',
  },
  {
    id: 'neither',
    title: 'Neither',
    body: 'Skip both if the store is not on Shopify, or if you do not want an on-page shopping chat and do not want visit reports.',
  },
] as const

export const flagshipFaq = [
  {
    question: 'What is the difference between ShopGuide and PathGuide?',
    answer:
      'ShopGuide is the shopping chat on the storefront. PathGuide is the analytics app that follows visits to checkout. They are two separate apps for the same store.',
  },
  {
    question: 'Do I need both apps?',
    answer:
      'No. You can run ShopGuide without PathGuide, and PathGuide without ShopGuide. Add PathGuide when you want ad performance, cohorts or retention, or when you use Path Explorer and want those reports after 1 January 2027.',
  },
  {
    question: 'What does ShopGuide cost?',
    answer:
      'ShopGuide is free for up to 5 orders made by chat, then $49, $149 or $349 a month depending on monthly sales. Larger stores should check the pricing docs.',
  },
  {
    question: 'Is PathGuide free?',
    answer: 'Yes. PathGuide is free.',
  },
  {
    question: 'How do I install ShopGuide?',
    answer:
      'Install it from the Shopify App Store, approve access, follow the Setup Guide, and add the ShopGuide Chat section in the theme editor.',
  },
  {
    question: 'How do I install PathGuide?',
    answer:
      'Install it from the Shopify App Store, approve access, then turn on Path Explorer Tracker in the theme App embeds. Heatmaps need the PathGuide tracker.',
  },
  {
    question: 'Does ShopGuide work with Klaviyo, Judge.me, Smile, Rivyo or Alia?',
    answer:
      'Yes. ShopGuide works with Klaviyo, Judge.me, Smile, Rivyo and Alia, plus Checkout, Shopify Admin, PathGuide and Claude.',
  },
  {
    question: 'What happens after 5 chat orders on the free ShopGuide plan?',
    answer:
      'The free plan ends when the chat has helped make 5 orders. The chat keeps working for 7 days while you pick a paid plan. After that the chat switches off until a plan is chosen.',
  },
]

export const comparisonPosts = [
  {
    title: 'ShopGuide vs. ZipChat: 5 Key Differences Between AI Shopping Agents and Chatbots',
    path: '/blog/5-key-differences-between-shopguides-ai-agent-and-chatbots-like-zipchat',
  },
]

export function formatUsd(amount: number): string {
  if (amount === 0) return 'Free'
  return `$${amount}`
}

export function appStoreUrl(app: AppId, medium: string, campaign = 'ai-assistants'): string {
  const base = apps[app].listingUrl
  const params = new URLSearchParams({
    utm_source: 'blog',
    utm_medium: medium,
    utm_campaign: campaign,
  })
  return `${base}?${params.toString()}`
}
