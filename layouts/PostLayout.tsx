import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import { formatDate, formatReadTime } from '@/lib/formatDate'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import ReadingProgressBar from '@/components/ReadingProgressBar'
import BlogAd, { BlogAdInlineWithInsertion } from '@/components/BlogAd'
import BlogPostVote from '@/components/BlogPostVote'
import { isBlogVoteStorageAvailable } from '@/lib/cloudflare-d1'
import NewsletterFormWithLogging from '@/components/NewsletterFormWithLogging'
import AppFactsBlock from '@/components/AppFactsBlock'

const editUrl = (path) => `${siteMetadata.siteRepo}/blob/main/data/${path}`
const discussUrl = (path) =>
  `https://mobile.twitter.com/search?q=${encodeURIComponent(`${siteMetadata.siteUrl}/${path}`)}`

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: CoreContent<Blog>
  prev?: CoreContent<Blog>
  children: ReactNode
}

function heroThumbnailSrc(post: CoreContent<Blog>): string | undefined {
  const imgs = post.images
  if (!imgs) return undefined
  if (typeof imgs === 'string') {
    const s = imgs.trim()
    return s.length > 0 ? s : undefined
  }
  if (Array.isArray(imgs) && imgs.length > 0 && typeof imgs[0] === 'string') {
    return imgs[0]
  }
  return undefined
}

function PostFooterNavLink({ post }: { post: CoreContent<Blog> }) {
  const thumb = heroThumbnailSrc(post)
  if (!post.path) return null
  return (
    <Link href={`/${post.path}`} className="group mt-3 block" aria-label={post.title}>
      {thumb && (
        <div className="relative mb-3 aspect-[16/9] w-full overflow-hidden rounded-xl">
          <Image
            src={thumb}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 768px) 350px, 100vw"
          />
        </div>
      )}
      <span className="font-semibold text-[var(--sg-fg)] group-hover:text-[var(--sg-link)]">
        {post.title}
      </span>
    </Link>
  )
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { filePath, path, slug, date, title, tags, images, readingTime } = content
  const callout = (content as CoreContent<Blog> & { callout?: string }).callout
  const basePath = path.split('/')[0]
  const displayImage = images && images.length > 0 ? images[0] : null
  const hideInlineAd = slug === 'ai-agent-vs-chatbot-how-to-tell-youre-leaking-conversions'
  const useObjectTop =
    slug ===
    'from-chatbots-to-digital-employees-how-noah-muller-is-building-the-future-of-agentic-commerce'
  const readTime = formatReadTime(readingTime)
  const votesEnabled = isBlogVoteStorageAvailable()

  return (
    <>
      <ReadingProgressBar />
      <BlogAd />
      <ScrollTopAndComment />
      <article data-post-slug={slug}>
        <header className="mx-auto max-w-[1080px] px-5 pt-8 md:px-8 md:pt-14">
          {tags && tags[0] && <Tag text={tags[0]} />}
          <div className="mt-5">
            <PageTitle>{title}</PageTitle>
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--sg-muted)]">
            {authorDetails.map((author) => (
              <span key={author.name} className="font-semibold text-[var(--sg-fg)]">
                {author.name}
              </span>
            ))}
            <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
            {readTime && <span>{readTime}</span>}
          </p>
          {displayImage && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl md:mt-10 md:aspect-[2/1]">
              <Image
                src={displayImage}
                alt={title}
                fill
                priority
                sizes="(min-width: 1080px) 1016px, 100vw"
                className={useObjectTop ? 'object-cover object-top' : 'object-cover'}
              />
            </div>
          )}
        </header>

        <div className="mx-auto grid max-w-[1080px] gap-x-14 px-5 pt-8 md:grid-cols-[200px_minmax(0,1fr)] md:px-8 md:pt-12">
          <aside className="hidden md:block">
            <div className="sticky top-8">
              {votesEnabled ? <BlogPostVote slug={slug} variant="sidebar" /> : null}
              {tags && (
                <div className={votesEnabled ? 'mt-8' : ''}>
                  <h2 className="mb-3 text-base font-bold text-[var(--sg-fg)]">Tags</h2>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-8">
                <Link
                  href={`/${basePath}`}
                  className="text-sm text-[var(--sg-link)] hover:underline"
                >
                  &larr; Back to the blog
                </Link>
              </div>
            </div>
          </aside>

          <div className="max-w-[45rem] min-w-0">
            {callout && (
              <div className="mb-10 rounded-2xl bg-[var(--sg-tint)] px-6 py-5">
                <p className="sg-kicker mb-1.5">TL;DR</p>
                <p className="text-lg leading-relaxed text-[var(--sg-fg)]">{callout}</p>
              </div>
            )}
            <div className="prose prose-lg dark:prose-invert max-w-none">{children}</div>
            {votesEnabled ? <BlogPostVote slug={slug} variant="inline" /> : null}
            <AppFactsBlock tags={tags} slug={slug} path={path} />
            {!hideInlineAd && <BlogAdInlineWithInsertion />}
            <div className="mt-8 border-t border-[var(--sg-line)] pt-6 text-sm text-[var(--sg-muted)]">
              <Link href={discussUrl(path)} rel="nofollow">
                Discuss on Twitter
              </Link>
              {` • `}
              <Link href={editUrl(filePath)}>View on GitHub</Link>
            </div>
            {siteMetadata.comments && (
              <div className="pt-6 pb-6 text-center text-[var(--sg-muted)]" id="comment">
                <Comments slug={slug} />
              </div>
            )}
            <div className="mt-10 pb-4">
              <NewsletterFormWithLogging />
            </div>
            {(next || prev) && (
              <div className="mt-8 grid gap-6 border-t border-[var(--sg-line-strong)] pt-6 md:grid-cols-2">
                {prev && prev.path && (
                  <div>
                    <h2 className="sg-kicker">Previous article</h2>
                    <PostFooterNavLink post={prev} />
                  </div>
                )}
                {next && next.path && (
                  <div>
                    <h2 className="sg-kicker">Next article</h2>
                    <PostFooterNavLink post={next} />
                  </div>
                )}
              </div>
            )}
            <div className="border-t border-[var(--sg-line)] py-6 md:hidden">
              {tags && (
                <div className="mb-6 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Tag key={tag} text={tag} />
                  ))}
                </div>
              )}
              <Link href={`/${basePath}`} className="text-sm text-[var(--sg-link)]">
                &larr; Back to the blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
