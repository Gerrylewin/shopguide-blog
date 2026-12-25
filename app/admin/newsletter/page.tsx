import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import { getSubscribers } from '@/lib/newsletter-storage'
import { getTrackingData } from '@/lib/newsletter-tracking'
import NewsletterAdminClient from './NewsletterAdminClient'
import Link from '@/components/Link'

export const dynamic = 'force-dynamic'

export default async function NewsletterAdminPage() {
  const posts = allCoreContent(sortPosts(allBlogs))
  const subscribers = await getSubscribers()
  const trackingData = await getTrackingData()

  return (
    <div>
      <div className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-[220px_minmax(0,1fr)]">
        <div className="border-b border-[var(--sg-line)] px-5 py-6 md:border-r md:border-b-0 md:border-[var(--sg-line-strong)]">
          <p className="sg-kicker">Admin</p>
        </div>
        <div className="px-5 py-6 md:px-8">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)]">
            Newsletter
          </h1>
          <p className="mt-2 text-[var(--sg-muted)]">
            Send a published post to subscribers, then see opens and clicks. A post can be sent
            once.
          </p>
          <div className="mt-3 flex gap-4 text-sm">
            <Link href="/admin/newsletter" className="text-[var(--sg-link)]">
              Newsletter
            </Link>
            <Link
              href="/admin/blog-votes"
              className="text-[var(--sg-muted)] hover:text-[var(--sg-link)]"
            >
              Reader votes
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 border-b border-[var(--sg-line-strong)] md:grid-cols-4">
        <div className="border-r border-b border-[var(--sg-line)] px-5 py-5 md:border-b-0">
          <p className="sg-kicker">Subscribers</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--sg-fg)]">{subscribers.length}</p>
        </div>
        <div className="border-b border-[var(--sg-line)] px-5 py-5 md:border-r md:border-b-0">
          <p className="sg-kicker">Newsletters sent</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--sg-fg)]">{trackingData.length}</p>
        </div>
        <div className="border-r border-[var(--sg-line)] px-5 py-5">
          <p className="sg-kicker">Helpful votes</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--sg-muted)]">—</p>
        </div>
        <div className="px-5 py-5">
          <p className="sg-kicker">Not helpful</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--sg-muted)]">—</p>
        </div>
      </div>

      <NewsletterAdminClient posts={posts} trackingData={trackingData} />
    </div>
  )
}
