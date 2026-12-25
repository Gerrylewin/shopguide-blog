export type AppFocus = 'shopguide' | 'pathguide' | 'both'

const PATHGUIDE_TAGS = new Set([
  'path-explorer',
  'customer-journey',
  'shopify-analytics',
  'analytics',
  'product-intelligence',
  'customer-segments',
  'revenue-attribution',
  'shopify-roas',
  'hidden-gems',
])

const SHOPGUIDE_TAGS = new Set([
  'guided-shopping',
  'on-page-agent',
  'shopguide',
  'shop-guide',
  'ai-agents',
  'chatbots',
  'product-discovery',
  'guided-discovery',
  'shopify-catalog-api',
  'live-catalog-api',
  'klaviyo',
  'integration-partners',
  'shopguide-integrations',
  'proactive-chat',
  'ai-product-recommendation-shopify',
  'shopping-agents',
  'agentic-discovery',
])

function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/\s+/g, '-')
}

export function appFocusForTags(tags: string[] | undefined): AppFocus {
  const normalized = (tags || []).map(normalizeTag)
  const wantsPath = normalized.some((tag) => PATHGUIDE_TAGS.has(tag))
  const wantsShop = normalized.some((tag) => SHOPGUIDE_TAGS.has(tag))

  if (wantsPath && wantsShop) return 'both'
  if (wantsPath) return 'pathguide'
  return 'shopguide'
}

export function appFocusLabel(focus: AppFocus): string {
  switch (focus) {
    case 'shopguide':
      return 'ShopGuide'
    case 'pathguide':
      return 'PathGuide'
    case 'both':
      return 'ShopGuide and PathGuide'
    default: {
      const exhaustive: never = focus
      return exhaustive
    }
  }
}

export function appFocusHeading(focus: AppFocus): string {
  switch (focus) {
    case 'shopguide':
      return 'Get shoppers talking on the product page'
    case 'pathguide':
      return 'See where every visit stopped'
    case 'both':
      return 'Talk to shoppers, then see where they stopped'
    default: {
      const exhaustive: never = focus
      return exhaustive
    }
  }
}
