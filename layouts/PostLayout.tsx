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
    <Link href={`/${post.path}`} className="group mt-2 block max-w-[220px]" aria-label={post.title}>
      {thumb && (
        <div className="relative mb-2 aspect-[16/9] w-full overflow-hidden border border-[var(--sg-line-strong)]">
          <Image src={thumb} alt="" fill className="object-cover" sizes="220px" />
        </div>
      )}
      <span className="text-primary-500 group-hover:text-primary-600 dark:group-hover:text-primary-400">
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
        <header className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-[220px_minmax(0,1fr)]">
          <div className="border-b border-[var(--sg-line)] px-5 py-6 md:border-r md:border-b-0 md:border-[var(--sg-line-strong)]">
            <time dateTime={date} className="block text-sm text-[var(--sg-muted)]">
              {formatDate(date, siteMetadata.locale)}
            </time>
            {authorDetails.map((author) => (
              <p key={author.name} className="mt-3 text-sm font-semibold text-[var(--sg-fg)]">
                {author.name}
              </p>
            ))}
            {readTime && <p className="mt-1 text-sm text-[var(--sg-muted)]">{readTime}</p>}
            {tags && tags[0] && (
              <p className="mt-3 text-sm text-[var(--sg-fg)]">{tags[0].split('-').join(' ')}</p>
            )}
          </div>
          <div className="px-5 py-6 md:px-8">
            {tags && tags[0] && (
              <p className="mb-3 text-[0.68rem] font-semibold tracking-[0.16em] text-[#2e9ab3] uppercase">
                {tags[0].split('-').join(' ')}
              </p>
            )}
            <PageTitle>{title}</PageTitle>
          </div>
        </header>

        <div className="grid md:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden border-r border-[var(--sg-line-strong)] px-5 py-6 md:block">
            {votesEnabled ? <BlogPostVote slug={slug} variant="sidebar" /> : null}
            {tags && (
              <div className="mt-8">
                <h2 className="sg-kicker mb-3">Tags</h2>
                <div className="flex flex-wrap">
                  {tags.map((tag) => (
                    <Tag key={tag} text={tag} />
                  ))}
                </div>
              </div>
            )}
            <div className="mt-8">
              <Link href={`/${basePath}`} className="text-sm text-[#2e9ab3] hover:underline">
                &larr; Back to the blog
              </Link>
            </div>
          </aside>

          <div className="min-w-0 px-5 py-6 md:px-8">
            {displayImage && (
              <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden border border-[var(--sg-line-strong)]">
                <Image
                  src={displayImage}
                  alt={title}
                  fill
                  className={useObjectTop ? 'object-cover object-top' : 'object-cover'}
                />
              </div>
            )}
            {callout && (
              <div className="mb-8 border border-l-4 border-[var(--sg-line-strong)] border-l-[#2e9ab3] px-5 py-4">
                <p className="mb-2 font-mono text-[0.68rem] tracking-[0.16em] text-[var(--sg-muted)] uppercase">
                  TL;DR
                </p>
                <p className="text-base leading-relaxed text-[var(--sg-fg)]">{callout}</p>
              </div>
            )}
            <div className="prose dark:prose-invert max-w-none">{children}</div>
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
            <div className="mt-8 border-t border-[var(--sg-line-strong)] pt-8 pb-8">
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
                <div className="mb-6 flex flex-wrap">
                  {tags.map((tag) => (
                    <Tag key={tag} text={tag} />
                  ))}
                </div>
              )}
              <Link href={`/${basePath}`} className="text-sm text-[#2e9ab3]">
                &larr; Back to the blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
