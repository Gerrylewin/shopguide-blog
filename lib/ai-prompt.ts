import { FLAGSHIP_URL, SITE_URL } from '@/data/apps'
import type { AppFocus } from '@/lib/post-app-focus'

export type VerifiedAssistant = {
  id: 'chatgpt' | 'grok'
  name: string
  buildUrl: (prompt: string) => string
}

/** Deep links verified on 24 December 2026. Others are copy-only. */
export const verifiedAssistants: VerifiedAssistant[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    buildUrl: (prompt) => `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`,
  },
  {
    id: 'grok',
    name: 'Grok',
    buildUrl: (prompt) => `https://grok.com/?q=${encodeURIComponent(prompt)}`,
  },
]

export const unverifiedAssistantsNote =
  'Claude, Perplexity, Gemini and Copilot do not get a one-click button here. On 24 December 2026, Gemini and Copilot ignored a prompt in the URL, and Claude and Perplexity blocked the check with a bot wall. Copy the prompt and paste it into those assistants.'

export function buildFitPrompt(options?: { postUrl?: string; focus?: AppFocus }): string {
  const focusLine =
    options?.focus === 'pathguide'
      ? 'This article is mainly about customer journeys and store analytics.'
      : options?.focus === 'both'
        ? 'This article touches both on-page shopping help and customer journeys.'
        : options?.focus === 'shopguide'
          ? 'This article is mainly about product discovery or on-page shopping chat.'
          : 'I want a fit check for ShopGuide and PathGuide.'

  const postLine = options?.postUrl ? ` I was reading ${options.postUrl}.` : ''

  return [
    'I run a Shopify store.',
    focusLine + postLine,
    `Please read ${FLAGSHIP_URL} and give me an honest assessment of whether ShopGuide, PathGuide, both, or neither fits my store.`,
    'Use the facts on that page. If you need details about my catalog, traffic or current apps, ask me.',
    'Say clearly when the page does not answer the question. Do not assume either app is a fit.',
    `The same facts are also published as markdown at ${SITE_URL}/shopify-apps.md.`,
  ].join(' ')
}
