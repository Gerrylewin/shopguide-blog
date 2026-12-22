import Link from '@/components/Link'
import Tag from '@/components/Tag'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'
import { formatDateIso } from '@/lib/formatDate'
import NewsletterFormWithLogging from '@/components/NewsletterFormWithLogging'
import BinaryFlowOverlay from '@/components/BinaryFlowOverlay'

const MAX_DISPLAY = 5
const TOP_BANNER_IMAGE =
  'https://assets.cdn.filesafe.space/YwFixzedrximlLRmcQo3/media/69a90ef2b003fa317da4ad48.png'

export default function Home({ posts }) {
  return (
    <>
      <section className="border-b border-[var(--sg-line-strong)]">
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={TOP_BANNER_IMAGE}
            alt="Featured visual"
            fill
            className="object-cover"
            priority
          />
        </div>
      </section>
      <div className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-[220px_minmax(0,1fr)]">
        <div className="hidden border-r border-[var(--sg-line-strong)] px-5 py-8 md:block">
          <p className="sg-kicker">Index</p>
        </div>
        <div className="relative overflow-hidden px-5 py-8 md:px-8">
          <BinaryFlowOverlay accentColor="#2e9ab3" canvasClassName="opacity-55 dark:opacity-68" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--sg-bg)_62%,transparent)_0%,color-mix(in_oklab,var(--sg-bg)_28%,transparent)_74%,transparent_100%)]"
          />
          <div className="relative z-10">
            <h1 className="font-heading text-4xl leading-none font-extrabold tracking-tight text-[var(--sg-fg)] md:text-5xl">
              Latest posts
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--sg-muted)]">
              {siteMetadata.description}
            </p>
          </div>
        </div>
      </div>
      <ul>
        {!posts.length && <li className="px-5 py-6">No posts found.</li>}
        {posts.slice(0, MAX_DISPLAY).map((post) => {
          const { slug, date, title, summary, tags, images } = post
          const displayImage = images && images.length > 0 ? images[0] : null
          const useObjectTop =
            slug ===
            'from-chatbots-to-digital-employees-how-noah-muller-is-building-the-future-of-agentic-commerce'
          return (
            <li key={slug} className="border-b border-[var(--sg-line-strong)]">
              <article className="grid gap-4 px-5 py-6 md:grid-cols-[120px_minmax(0,1fr)] md:px-8">
                <time dateTime={date} className="font-mono text-xs text-[var(--sg-muted)]">
                  {formatDateIso(date)}
                </time>
                <div>
                  <div className="mb-2 flex flex-wrap">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                  <h2 className="font-heading text-2xl leading-8 font-bold tracking-tight">
                    <Link
                      href={`/blog/${slug}`}
                      className="text-[var(--sg-fg)] hover:text-[#2e9ab3]"
                    >
                      {title}
                    </Link>
                  </h2>
                  {displayImage && (
                    <Link href={`/blog/${slug}`} aria-label={title} className="mt-4 block">
                      <div className="relative aspect-video w-full overflow-hidden border border-[var(--sg-line-strong)]">
                        <Image
                          src={displayImage}
                          alt={title}
                          fill
                          className={useObjectTop ? 'object-cover object-top' : 'object-cover'}
                        />
                      </div>
                    </Link>
                  )}
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--sg-muted)]">
                    {summary}
                  </p>
                  <div className="mt-3 text-sm font-medium">
                    <Link
                      href={`/blog/${slug}`}
                      className="text-[#2e9ab3] hover:underline"
                      aria-label={`Read more: "${title}"`}
                    >
                      Read more &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
      {posts.length > MAX_DISPLAY && (
        <div className="flex justify-end border-b border-[var(--sg-line-strong)] px-5 py-4 text-sm font-semibold tracking-[0.12em] uppercase">
          <Link href="/blog" className="text-[#2e9ab3]" aria-label="All posts">
            All Posts &rarr;
          </Link>
        </div>
      )}
      {siteMetadata.newsletter?.provider && (
        <div className="flex items-center justify-center px-5 py-10">
          <NewsletterFormWithLogging />
        </div>
      )}
    </>
  )
}
