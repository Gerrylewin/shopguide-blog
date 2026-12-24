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
  organization,
  pathExplorerMoveNote,
  pathGuide,
  pricingConflictNote,
  shopGuide,
} from '@/data/apps'
import { genPageMetadata } from 'app/seo'

export const metadata: Metadata = {
  ...genPageMetadata({
    title: 'ShopGuide and PathGuide for Shopify stores',
    description:
      'Which Shopify app fits: ShopGuide for on-page shopping chat, PathGuide for customer journeys, both, or neither. Pricing, install steps, and limits.',
  }),
  alternates: {
    canonical: FLAGSHIP_PATH,
    types: {
      'text/markdown': `${FLAGSHIP_URL.replace('https://blog.yourshopguide.com', '')}.md`,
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
        email: organization.email,
        address: organization.address,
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
        <div className="relative z-10 grid md:grid-cols-[minmax(0,1.2fr)_minmax(240px,0.8fr)]">
          <div className="border-b border-[var(--sg-line)] px-5 py-10 md:border-r md:border-b-0 md:px-8">
            <p className="sg-kicker mb-3">Shopify apps</p>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)] md:text-5xl">
              ShopGuide helps the shopper. PathGuide shows the visit.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--sg-fg)]">
              {bothAppsQuotable}
            </p>
            <p className="mt-4 text-sm text-[var(--sg-muted)]">
              Facts last checked {FACTS_CHECKED_LABEL}. Sources: the live Shopify App Store listings
              and docs.yourshopguide.com.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-3 px-5 py-8 md:px-8">
            <TrackedAppStoreLink
              href={appStoreUrl('shopguide', 'flagship')}
              app="shopguide"
              surface="flagship"
              className="sg-btn px-4 py-3 text-xs"
            >
              Install ShopGuide
            </TrackedAppStoreLink>
            <TrackedAppStoreLink
              href={appStoreUrl('pathguide', 'flagship')}
              app="pathguide"
              surface="flagship"
              className="sg-btn-ghost px-4 py-3 text-xs"
            >
              Install PathGuide
            </TrackedAppStoreLink>
            <Link href="/shopify-apps.md" className="text-sm text-[#2e9ab3] underline">
              Markdown version of this page
            </Link>
          </div>
        </div>
      </header>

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
        </div>
      </section>

      <section className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <p className="sg-kicker mb-2">Pricing</p>
        <h2 className="font-heading text-3xl font-extrabold text-[var(--sg-fg)]">
          Current App Store prices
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
          {pricingConflictNote}{' '}
          <a href={docsPricingUrl} className="text-[#2e9ab3] underline">
            Plans and pricing in the docs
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
              ShopGuide install docs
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
              PathGuide docs
            </a>
            {' · '}
            <a href={docsBothAppsUrl} className="text-[#2e9ab3] underline">
              How the two apps fit together
            </a>
          </p>
        </div>
      </section>

      <section className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-2">
        <div className="border-b border-[var(--sg-line)] px-5 py-8 md:border-r md:border-b-0 md:px-8">
          <h2 className="font-heading text-2xl font-extrabold">Not a fit if</h2>
          <h3 className="mt-4 font-semibold">ShopGuide</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {shopGuide.notFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="mt-4 font-semibold">PathGuide</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {pathGuide.notFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="px-5 py-8 md:px-8">
          <h2 className="font-heading text-2xl font-extrabold">Who it is for</h2>
          <h3 className="mt-4 font-semibold">ShopGuide</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {shopGuide.forWho.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="mt-4 font-semibold">PathGuide</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {pathGuide.forWho.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <AskYourAI variant="full" surface="flagship" />
      </section>

      <section className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <FAQSection items={flagshipFaq} />
      </section>

      <section className="px-5 py-8 md:px-8">
        <h2 className="font-heading text-2xl font-extrabold">Links and sources</h2>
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
        <p className="mt-6 text-sm text-[var(--sg-muted)]">
          Facts last checked {FACTS_CHECKED_LABEL}. Developer address on the App Store listings:{' '}
          {organization.address}.
        </p>
      </section>
    </>
  )
}
