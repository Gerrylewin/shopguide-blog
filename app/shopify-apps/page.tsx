import type { Metadata } from 'next'
import Link from '@/components/Link'
import BinaryFlowOverlay from '@/components/BinaryFlowOverlay'
import AskYourAI from '@/components/AskYourAI'
import FAQSection from '@/components/FAQSection'
import TrackedAppStoreLink from '@/components/TrackedAppStoreLink'
import {
  FACTS_CHECKED_LABEL,
  FLAGSHIP_PATH,
  FLAGSHIP_URL,
  appStoreUrl,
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
import { genPageMetadata } from 'app/seo'

export const metadata: Metadata = {
  ...genPageMetadata({
    title: 'Most shoppers leave without a word',
    description:
      'ShopGuide gets shoppers talking on the product page. PathGuide shows where every visit stopped. Free to start on Shopify.',
  }),
  alternates: {
    canonical: FLAGSHIP_PATH,
    types: {
      'text/markdown': '/shopify-apps.md',
    },
  },
}

function softwareApplicationJson(app: typeof shopGuide, medium: string) {
  return {
    '@type': 'SoftwareApplication',
    name: app.listingName,
    applicationCategory: app.applicationCategory,
    operatingSystem: app.operatingSystem,
    description: app.quotable,
    url: app.listingUrl,
    installUrl: appStoreUrl(app.id, medium, 'flagship-jsonld'),
    offers: app.plans.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: plan.monthlyUsd.toFixed(2),
      priceCurrency: 'USD',
      description: plan.summary,
      url: app.listingUrl,
    })),
  }
}

export default function ShopifyAppsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: organization.name,
        url: organization.url,
        sameAs: organization.sameAs,
      },
      softwareApplicationJson(shopGuide, 'flagship'),
      softwareApplicationJson(pathGuide, 'flagship'),
      {
        '@type': 'WebPage',
        name: 'ShopGuide and PathGuide for Shopify stores',
        url: FLAGSHIP_URL,
        dateModified: '2026-12-24',
        description: bothAppsQuotable,
      },
      {
        '@type': 'FAQPage',
        mainEntity: flagshipFaq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="alternate" type="text/markdown" href="/shopify-apps.md" />
      <link rel="describedby" href="/llms.txt" />

      <header className="relative overflow-hidden border-b border-[var(--sg-line-strong)]">
        <BinaryFlowOverlay accentColor="#2e9ab3" canvasClassName="opacity-50 dark:opacity-60" />
        <div className="relative z-10 px-5 py-10 md:px-8 md:py-14">
          <p className="sg-kicker mb-3">For Shopify stores</p>
          <h1 className="font-heading max-w-4xl text-4xl font-extrabold tracking-tight text-[var(--sg-fg)] md:text-6xl">
            Most shoppers leave without a word. ShopGuide gets them talking.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--sg-fg)] md:text-xl">
            PathGuide shows where every visit stopped. Two apps. Use one, or both.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--sg-muted)]">
            {bothAppsQuotable}
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] p-4">
              <p className="text-sm font-semibold text-[var(--sg-fg)]">
                ShopGuide. Free for up to 5 orders made by chat.
              </p>
              <TrackedAppStoreLink
                href={appStoreUrl('shopguide', 'flagship')}
                app="shopguide"
                surface="flagship"
                className="sg-btn mt-3 flex w-full px-4 py-3 text-xs"
              >
                Install ShopGuide
              </TrackedAppStoreLink>
            </div>
            <div className="border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] p-4">
              <p className="text-sm font-semibold text-[var(--sg-fg)]">PathGuide. Free.</p>
              <TrackedAppStoreLink
                href={appStoreUrl('pathguide', 'flagship')}
                app="pathguide"
                surface="flagship"
                className="sg-btn-ghost mt-3 flex w-full px-4 py-3 text-xs"
              >
                Install PathGuide
              </TrackedAppStoreLink>
            </div>
          </div>
          <p className="mt-4 text-sm text-[var(--sg-muted)]">
            Facts checked {FACTS_CHECKED_LABEL}.{' '}
            <Link href="/shopify-apps.md" className="text-[#2e9ab3] underline">
              Markdown version
            </Link>
          </p>
        </div>
      </header>

      <section className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-2">
        <div className="border-b border-[var(--sg-line)] px-5 py-8 md:border-r md:border-b-0 md:px-8">
          <p className="sg-kicker mb-2">Example</p>
          <h2 className="font-heading text-2xl font-extrabold text-[var(--sg-fg)]">
            A shopper asks. The chat answers.
          </h2>
          <div className="mt-5 space-y-3">
            <div className="border border-[var(--sg-line)] p-3">
              <p className="text-xs font-semibold tracking-[0.12em] text-[var(--sg-muted)] uppercase">
                Shopper
              </p>
              <p className="mt-1 text-sm text-[var(--sg-fg)]">Is this jacket waterproof?</p>
            </div>
            <div className="border border-[#2e9ab3] p-3">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2e9ab3] uppercase">
                ShopGuide
              </p>
              <p className="mt-1 text-sm text-[var(--sg-fg)]">
                It is rated for rain. Want me to add your size to the cart?
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm text-[var(--sg-muted)]">
            Example only. The live chat answers from that store&apos;s catalog.
          </p>
        </div>
        <div className="px-5 py-8 md:px-8">
          <p className="sg-kicker mb-2">Example</p>
          <h2 className="font-heading text-2xl font-extrabold text-[var(--sg-fg)]">
            A visit that stopped before checkout
          </h2>
          <ol className="mt-5 space-y-0">
            {['Home page', 'Collection', 'Product page', 'Left the store'].map((step, index) => (
              <li key={step} className="flex items-stretch gap-3">
                <div className="flex w-6 flex-col items-center">
                  <span className="mt-1 h-3 w-3 border border-[var(--sg-line-strong)] bg-[#2e9ab3]" />
                  {index < 3 ? <span className="w-px flex-1 bg-[var(--sg-line-strong)]" /> : null}
                </div>
                <p
                  className={`pb-4 text-sm ${index === 3 ? 'font-semibold text-[var(--sg-fg)]' : 'text-[var(--sg-muted)]'}`}
                >
                  {step}
                </p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-[var(--sg-muted)]">
            Example only. PathGuide draws this from the store&apos;s own visits.
          </p>
        </div>
      </section>

      <div className="grid gap-0 border-b border-[var(--sg-line-strong)] md:grid-cols-2">
        <section className="border-b border-[var(--sg-line)] px-5 py-8 md:border-r md:border-b-0 md:px-8">
          <p className="sg-kicker mb-2">ShopGuide</p>
          <h2 className="font-heading text-2xl font-extrabold text-[var(--sg-fg)]">
            {shopGuide.listingName}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--sg-fg)]">{shopGuide.quotable}</p>
        </section>
        <section className="px-5 py-8 md:px-8">
          <p className="sg-kicker mb-2">PathGuide</p>
          <h2 className="font-heading text-2xl font-extrabold text-[var(--sg-fg)]">
            {pathGuide.listingName}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--sg-fg)]">{pathGuide.quotable}</p>
        </section>
      </div>

      <section className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <p className="sg-kicker mb-2">Which one fits</p>
        <h2 className="font-heading text-3xl font-extrabold text-[var(--sg-fg)]">
          ShopGuide, PathGuide, both, or neither
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {decisionGuide.map((item) => (
            <article key={item.id} className="border border-[var(--sg-line-strong)] p-5">
              <h3 className="font-heading text-xl font-bold text-[var(--sg-fg)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--sg-muted)]">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-2">
        <div className="border-b border-[var(--sg-line)] px-5 py-8 md:border-r md:border-b-0 md:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[var(--sg-fg)]">
            What ShopGuide does
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--sg-fg)]">
            {shopGuide.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="font-heading mt-6 text-lg font-bold">Works with</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--sg-muted)]">
            {shopGuide.worksWith.join(', ')}.
          </p>
          <h3 className="font-heading mt-6 text-lg font-bold">Who it is for</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {shopGuide.forWho.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="font-heading mt-6 text-lg font-bold">Not a fit if</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--sg-muted)]">
            {shopGuide.notFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="px-5 py-8 md:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[var(--sg-fg)]">
            What PathGuide does
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--sg-fg)]">
            {pathGuide.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="font-heading mt-6 text-lg font-bold">Works with</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--sg-muted)]">
            {pathGuide.worksWith.join(', ')}.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--sg-muted)]">
            {pathExplorerMoveNote}
          </p>
          <h3 className="font-heading mt-6 text-lg font-bold">Who it is for</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {pathGuide.forWho.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="font-heading mt-6 text-lg font-bold">Not a fit if</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--sg-muted)]">
            {pathGuide.notFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <p className="sg-kicker mb-2">Pricing</p>
        <h2 className="font-heading text-3xl font-extrabold text-[var(--sg-fg)]">
          Start free. Then pay by store size.
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--sg-muted)]">
          {shopGuide.pricingNote} {pathGuide.pricingNote}
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="font-heading text-xl font-bold">ShopGuide</h3>
            <ul className="mt-3 space-y-3">
              {shopGuide.plans.map((plan) => (
                <li key={plan.name} className="border border-[var(--sg-line)] p-4">
                  <p className="font-semibold text-[var(--sg-fg)]">
                    {plan.name}: {plan.monthlyUsd === 0 ? 'Free' : `$${plan.monthlyUsd} / month`}
                  </p>
                  <p className="mt-1 text-sm text-[var(--sg-muted)]">{plan.summary}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold">PathGuide</h3>
            <ul className="mt-3 space-y-3">
              {pathGuide.plans.map((plan) => (
                <li key={plan.name} className="border border-[var(--sg-line)] p-4">
                  <p className="font-semibold text-[var(--sg-fg)]">{plan.name}: Free</p>
                  <p className="mt-1 text-sm text-[var(--sg-muted)]">{plan.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--sg-fg)]">
          {largerStoresPricingNote}{' '}
          <a href={docsPricingUrl} className="text-[#2e9ab3] underline">
            Pricing docs
          </a>
          .
        </p>
      </section>

      <section className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-2">
        <div className="border-b border-[var(--sg-line)] px-5 py-8 md:border-r md:border-b-0 md:px-8">
          <h2 className="font-heading text-2xl font-extrabold">Install ShopGuide</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            {shopGuide.installSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm">
            <a href={docsInstallShopGuideUrl} className="text-[#2e9ab3] underline">
              ShopGuide install guide
            </a>
          </p>
        </div>
        <div className="px-5 py-8 md:px-8">
          <h2 className="font-heading text-2xl font-extrabold">Install PathGuide</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            {pathGuide.installSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-4 text-sm">
            <a href={docsPathGuideUrl} className="text-[#2e9ab3] underline">
              PathGuide guide
            </a>
            {' · '}
            <a href={docsBothAppsUrl} className="text-[#2e9ab3] underline">
              How the two apps fit together
            </a>
          </p>
        </div>
      </section>

      <section className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <AskYourAI variant="full" surface="flagship" />
      </section>

      <section className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <FAQSection items={flagshipFaq} />
      </section>

      <section className="px-5 py-8 md:px-8">
        <h2 className="font-heading text-2xl font-extrabold">Links</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>
            <a href={shopGuide.listingUrl} className="text-[#2e9ab3] underline">
              ShopGuide on the Shopify App Store
            </a>
          </li>
          <li>
            <a href={pathGuide.listingUrl} className="text-[#2e9ab3] underline">
              PathGuide on the Shopify App Store
            </a>
          </li>
          <li>
            <a href={shopGuide.docsUrl} className="text-[#2e9ab3] underline">
              ShopGuide documentation
            </a>
          </li>
          <li>
            <a href={pathGuide.docsUrl} className="text-[#2e9ab3] underline">
              PathGuide documentation
            </a>
          </li>
          {comparisonPosts.map((post) => (
            <li key={post.path}>
              <Link href={post.path} className="text-[#2e9ab3] underline">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
        <h3 className="font-heading mt-6 text-lg font-bold">ShopGuide profiles</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {organization.sameAs.map((url) => (
            <li key={url}>
              <a href={url} className="text-[#2e9ab3] underline">
                {url}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-[var(--sg-muted)]">Facts checked {FACTS_CHECKED_LABEL}.</p>
      </section>
    </>
  )
}
