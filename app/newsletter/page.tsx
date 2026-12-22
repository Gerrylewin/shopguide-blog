import { genPageMetadata } from 'app/seo'
import NewsletterFormWithLogging from '@/components/NewsletterFormWithLogging'

export const metadata = genPageMetadata({ title: 'Newsletter - ShopGuide Blog' })

export default function Newsletter() {
  return (
    <div className="grid min-h-[60vh] md:grid-cols-[220px_minmax(0,1fr)]">
      <div className="hidden border-r border-[var(--sg-line-strong)] px-5 py-8 md:block">
        <p className="sg-kicker">Newsletter</p>
      </div>
      <div className="px-5 py-10 md:px-8">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)]">
          Subscribe to our Newsletter
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--sg-muted)]">
          Get the latest insights on Agentic Commerce, AI trends, and Shopify growth strategies
          delivered straight to your inbox.
        </p>
        <div className="mt-8">
          <NewsletterFormWithLogging />
        </div>
      </div>
    </div>
  )
}
