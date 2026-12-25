/** Mirrors yourshopguide.com footer menus — update manually when the store footer changes. */

export const shopStoreUrl = 'https://www.yourshopguide.com'

export type FooterColumn = {
  title: string
  titleHref: string
  titleTargetBlank?: boolean
  links: { label: string; href: string }[]
  /** Optional button under the links (shown as a button, not a link). */
  button?: { label: string; href: string }
}

export const footerColumns: FooterColumn[] = [
  {
    title: 'Why ShopGuide',
    titleHref: `${shopStoreUrl}/blogs/why-shopguide`,
    links: [
      {
        label: 'ShopGuide vs Zipchat',
        href: `${shopStoreUrl}/blogs/why-shopguide/shopguide-vs-zipchat-which-ai-actually-fits-a-shopify-store`,
      },
      {
        label: 'ShopGuide vs Tidio',
        href: `${shopStoreUrl}/blogs/why-shopguide/shopguide-vs-tidio`,
      },
      { label: 'ShopGuide for Agencies', href: `${shopStoreUrl}/pages/for-agencies` },
      { label: 'ShopGuide for Developers', href: `${shopStoreUrl}/pages/for-developers` },
      { label: 'Become a Partner', href: `${shopStoreUrl}/pages/partners` },
    ],
    button: {
      label: 'Free store audit',
      href: 'https://shop-guide-audit-tool.vercel.app/?utm_source=blog&utm_medium=footer',
    },
  },
  {
    title: 'Integrations',
    titleHref: `${shopStoreUrl}/blogs/integrations`,
    links: [
      { label: 'Slack', href: `${shopStoreUrl}/blogs/integrations` },
      { label: 'Klaviyo', href: `${shopStoreUrl}/blogs/integrations/klaviyo-shopguide` },
      { label: 'Smile.io', href: `${shopStoreUrl}/blogs/integrations/smile-io-shopguide` },
      { label: 'Alia', href: `${shopStoreUrl}/blogs/integrations/alia-shopguide` },
      { label: 'Judge.me', href: `${shopStoreUrl}/blogs/integrations/judge-me-shopguide` },
      { label: 'Rivyo', href: `${shopStoreUrl}/blogs/integrations/rivyo-shopguide` },
    ],
  },
  {
    title: 'Company',
    titleHref: 'https://www.linkedin.com/company/yourshopguide',
    titleTargetBlank: true,
    links: [
      { label: 'Trust & Compliance', href: `${shopStoreUrl}/pages/trust` },
      {
        label: 'About the founder',
        href: 'https://blog.yourshopguide.com/blog/from-chatbots-to-digital-employees-how-noah-muller-is-building-the-future-of-agentic-commerce',
      },
      { label: 'About the team', href: 'https://blog.yourshopguide.com/about' },
      { label: 'Case studies', href: `${shopStoreUrl}/pages/case-studies` },
      {
        label: 'ShopGuide tutorial [YouTube]',
        href: 'https://youtu.be/PYH2w-_xjuE?si=_pDuKteeINOO-Ylm',
      },
      { label: "What's new", href: `${shopStoreUrl}/pages/whats-new` },
      { label: 'Impressum', href: `${shopStoreUrl}/pages/impressum` },
    ],
  },
]

export const footerPolicies: { label: string; href: string }[] = [
  { label: 'Privacy policy', href: `${shopStoreUrl}/policies/privacy-policy` },
  { label: 'Contact information', href: `${shopStoreUrl}/policies/contact-information` },
  { label: 'Legal notice', href: `${shopStoreUrl}/policies/legal-notice` },
  { label: 'Refund policy', href: `${shopStoreUrl}/policies/refund-policy` },
  { label: 'Terms of service', href: `${shopStoreUrl}/policies/terms-of-service` },
  { label: 'Documentation', href: 'https://docs.yourshopguide.com/' },
]
