import { genPageMetadata } from 'app/seo'
import NewsletterFormWithLogging from '@/components/NewsletterFormWithLogging'

export const metadata = genPageMetadata({ title: 'Newsletter - ShopGuide Blog' })

export default function Newsletter() {
  return (
    <div className="min-h-[60vh] px-5 pt-10 pb-10 md:px-8 md:pt-14">
      <h1 className="max-w-3xl text-4xl leading-none font-extrabold text-balance text-[var(--sg-fg)] md:text-6xl">
        Subscribe to our Newsletter
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--sg-body)]">
        Get the latest insights on Agentic Commerce, AI trends, and Shopify growth strategies
        delivered straight to your inbox.
      </p>
      <div className="mt-8">
        <NewsletterFormWithLogging />
      </div>
    </div>
  )
}
