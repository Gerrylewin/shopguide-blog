import Link from '@/components/Link'
import Tag from '@/components/Tag'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'
import { formatDate } from '@/lib/formatDate'
import NewsletterFormWithLogging from '@/components/NewsletterFormWithLogging'

const MAX_DISPLAY = 5
const TOP_ALIGNED_SLUG =
  'from-chatbots-to-digital-employees-how-noah-muller-is-building-the-future-of-agentic-commerce'

function PostCard({ post, featured = false }) {
  const { slug, date, title, summary, tags, images } = post
  const displayImage = images && images.length > 0 ? images[0] : null
  return (
    <article
      className={`sg-card sg-card-link group relative flex h-full flex-col overflow-hidden ${featured ? 'lg:grid lg:grid-cols-[1.2fr_1fr]' : ''}`}
    >
      {displayImage && (
        <div className={`relative aspect-video overflow-hidden ${featured ? 'lg:h-full' : ''}`}>
          <Image
            src={displayImage}
            alt=""
            fill
            priority={featured}
            sizes={
              featured ? '(min-width: 1024px) 660px, 100vw' : '(min-width: 768px) 590px, 100vw'
            }
            className={`object-cover ${slug === TOP_ALIGNED_SLUG ? 'object-top' : ''}`}
          />
        </div>
      )}
      <div
        className={`flex flex-1 flex-col p-6 ${featured ? 'lg:justify-center lg:p-10' : 'md:p-7'}`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {/* Above the card-wide title link, so the tag stays clickable. */}
          {tags?.[0] && (
            <span className="relative z-10">
              <Tag text={tags[0]} />
            </span>
          )}
          <time dateTime={date} className="text-sm text-[var(--sg-muted)]">
            {formatDate(date, siteMetadata.locale)}
          </time>
        </div>
        <h2
          className={`mt-4 font-bold text-balance ${featured ? 'text-2xl leading-tight md:text-4xl md:leading-[1.1]' : 'text-xl leading-snug md:text-2xl'}`}
        >
          <Link
            href={`/blog/${slug}`}
            className="text-[var(--sg-fg)] group-hover:text-[var(--sg-link)] after:absolute after:inset-0"
          >
            {title}
          </Link>
        </h2>
        <p
          className={`mt-3 leading-relaxed text-[var(--sg-muted)] ${featured ? 'line-clamp-4 md:text-lg' : 'line-clamp-3'}`}
        >
          {summary}
        </p>
      </div>
    </article>
  )
}

export default function Home({ posts }) {
  const [featured, ...rest] = posts.slice(0, MAX_DISPLAY)
  return (
    <div className="px-5 pb-10 md:px-8">
      <div className="pt-10 pb-10 md:pt-16 md:pb-12">
        <h1 className="text-5xl leading-none font-extrabold text-[var(--sg-fg)] md:text-7xl">
          Latest posts
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--sg-body)]">
          {siteMetadata.description}
        </p>
      </div>
      {!featured && <p className="py-6">No posts found.</p>}
      {featured && <PostCard post={featured} featured />}
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
      {posts.length > MAX_DISPLAY && (
        <div className="mt-10 flex justify-center">
          <Link href="/blog" className="sg-btn-ghost px-7 py-3" aria-label="All posts">
            All posts
          </Link>
        </div>
      )}
      {siteMetadata.newsletter?.provider && (
        <div className="mt-16 flex justify-center">
          <NewsletterFormWithLogging />
        </div>
      )}
    </div>
  )
}
