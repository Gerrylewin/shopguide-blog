'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDateIso } from '@/lib/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '')
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav
      className="grid grid-cols-3 border-t border-[var(--sg-line-strong)] text-[0.68rem] font-semibold tracking-[0.14em] uppercase"
      aria-label="Pagination"
    >
      <div className="border-r border-[var(--sg-line-strong)] px-4 py-4">
        {!prevPage && (
          <button className="cursor-auto text-[var(--sg-muted)]" disabled={!prevPage}>
            Previous
          </button>
        )}
        {prevPage && (
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
            className="text-[var(--sg-fg)] hover:text-[#2e9ab3]"
          >
            Previous
          </Link>
        )}
      </div>
      <div className="flex items-center justify-center px-4 py-4 text-[var(--sg-muted)]">
        {currentPage} of {totalPages}
      </div>
      <div className="border-l border-[var(--sg-line-strong)] px-4 py-4 text-right">
        {!nextPage && (
          <button className="cursor-auto text-[var(--sg-muted)]" disabled={!nextPage}>
            Next
          </button>
        )}
        {nextPage && (
          <Link
            href={`/${basePath}/page/${currentPage + 1}`}
            rel="next"
            className="text-[var(--sg-fg)] hover:text-[#2e9ab3]"
          >
            Next
          </Link>
        )}
      </div>
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts
  const isBlogIndex = title === 'All Posts'
  const heading = isBlogIndex ? 'Latest posts' : title
  const selectedTag = pathname.includes('/tags/')
    ? decodeURI(pathname.split('/tags/')[1] || '').split('/')[0]
    : ''

  return (
    <div>
      <div className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-[260px_minmax(0,1fr)]">
        <div className="hidden border-r border-[var(--sg-line-strong)] px-5 py-8 md:block">
          <p className="sg-kicker">Index</p>
        </div>
        <div className="px-5 py-8 md:px-8">
          <h1 className="font-heading text-4xl leading-none font-extrabold tracking-tight text-[var(--sg-fg)] md:text-5xl">
            {heading}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--sg-muted)]">
            {isBlogIndex
              ? 'Guides on guided shopping, agentic commerce, and helping shoppers find the right product.'
              : `${posts.length} post${posts.length !== 1 ? 's' : ''} in this topic.`}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden border-r border-[var(--sg-line-strong)] md:block">
          <div className="px-5 pt-5 pb-3">
            <p className="sg-kicker">Topics</p>
          </div>
          <ul className="max-h-[70vh] overflow-auto">
            <li className="border-t border-[var(--sg-line)]">
              {pathname.startsWith('/blog') ? (
                <div className="flex items-center justify-between border-l-2 border-[#2e9ab3] bg-[color-mix(in_oklab,#2e9ab3_10%,transparent)] px-5 py-2.5 text-sm">
                  <span>All posts</span>
                  <span className="text-[var(--sg-muted)]">{posts.length}</span>
                </div>
              ) : (
                <Link
                  href="/blog"
                  className="flex items-center justify-between px-5 py-2.5 text-sm text-[var(--sg-fg)] hover:bg-[color-mix(in_oklab,var(--sg-fg)_4%,transparent)]"
                >
                  <span>All posts</span>
                  <span className="text-[var(--sg-muted)]">{posts.length}</span>
                </Link>
              )}
            </li>
            {sortedTags.map((t) => {
              const active = selectedTag === slug(t)
              return (
                <li key={t} className="border-t border-[var(--sg-line)]">
                  {active ? (
                    <div className="flex items-center justify-between gap-3 border-l-2 border-[#2e9ab3] bg-[color-mix(in_oklab,#2e9ab3_10%,transparent)] px-5 py-2.5 text-sm">
                      <span>{t}</span>
                      <span className="text-[var(--sg-muted)]">{tagCounts[t]}</span>
                    </div>
                  ) : (
                    <Link
                      href={`/tags/${slug(t)}`}
                      className="flex items-center justify-between gap-3 px-5 py-2.5 text-sm text-[var(--sg-fg)] hover:bg-[color-mix(in_oklab,var(--sg-fg)_4%,transparent)]"
                      aria-label={`View posts tagged ${t}`}
                    >
                      <span>{t}</span>
                      <span className="text-[var(--sg-muted)]">{tagCounts[t]}</span>
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </aside>

        <div>
          <ul key={pathname}>
            {displayPosts.map((post) => {
              const { path, date, title: postTitle, summary, tags } = post
              return (
                <li key={path} className="border-b border-[var(--sg-line-strong)]">
                  <article className="grid gap-4 px-5 py-6 md:grid-cols-[120px_minmax(0,1fr)] md:px-8">
                    <div>
                      <time
                        dateTime={date}
                        className="block font-mono text-xs text-[var(--sg-muted)]"
                        suppressHydrationWarning
                      >
                        {formatDateIso(date)}
                      </time>
                      <p className="mt-1 text-xs text-[var(--sg-muted)]">Guide</p>
                    </div>
                    <div>
                      <div className="mb-2 flex flex-wrap">
                        {tags?.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                      <h2 className="font-heading text-2xl leading-8 font-bold tracking-tight">
                        <Link
                          href={`/${path}`}
                          className="text-[var(--sg-fg)] hover:text-[#2e9ab3]"
                        >
                          {postTitle}
                        </Link>
                      </h2>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--sg-muted)]">
                        {summary}
                      </p>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
          {pagination && pagination.totalPages > 1 && (
            <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
          )}
        </div>
      </div>
    </div>
  )
}
