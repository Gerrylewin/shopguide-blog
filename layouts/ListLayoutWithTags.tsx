'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from '@/lib/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import Image from '@/components/Image'
import siteMetadata from '@/data/siteMetadata'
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
    <nav className="mt-8 flex items-center justify-between gap-4" aria-label="Pagination">
      {prevPage ? (
        <Link
          href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
          rel="prev"
          className="sg-btn-ghost px-5 py-2.5 text-sm"
        >
          Previous
        </Link>
      ) : (
        <button className="sg-btn px-5 py-2.5 text-sm" disabled>
          Previous
        </button>
      )}
      <span className="text-sm text-[var(--sg-muted)]">
        {currentPage} of {totalPages}
      </span>
      {nextPage ? (
        <Link
          href={`/${basePath}/page/${currentPage + 1}`}
          rel="next"
          className="sg-btn-ghost px-5 py-2.5 text-sm"
        >
          Next
        </Link>
      ) : (
        <button className="sg-btn px-5 py-2.5 text-sm" disabled>
          Next
        </button>
      )}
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

  const topicClass = (active: boolean) =>
    `flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-[0.9375rem] ${
      active
        ? 'bg-[var(--sg-tint)] font-semibold text-[var(--sg-link)]'
        : 'text-[var(--sg-body)] hover:bg-[var(--sg-tint)] hover:text-[var(--sg-link)]'
    }`

  return (
    <div className="px-5 pb-10 md:px-8">
      <div className="pt-10 pb-10 md:pt-14">
        <h1 className="text-4xl leading-none font-extrabold text-balance text-[var(--sg-fg)] md:text-6xl">
          {heading}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--sg-body)]">
          {isBlogIndex
            ? 'Guides on guided shopping, agentic commerce, and helping shoppers find the right product.'
            : `${posts.length} post${posts.length !== 1 ? 's' : ''} in this topic.`}
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden md:block">
          <div className="sg-card sticky top-6 p-3">
            <h2 className="px-3 pt-2 pb-2 text-base font-bold text-[var(--sg-fg)]">Topics</h2>
            <ul className="max-h-[70vh] overflow-auto">
              <li>
                {pathname.startsWith('/blog') ? (
                  <div className={topicClass(true)}>
                    <span>All posts</span>
                    <span>{posts.length}</span>
                  </div>
                ) : (
                  <Link href="/blog" className={topicClass(false)}>
                    All posts
                  </Link>
                )}
              </li>
              {sortedTags.map((t) => {
                const active = selectedTag === slug(t)
                const label = t.split('-').join(' ')
                return (
                  <li key={t}>
                    {active ? (
                      <div className={topicClass(true)}>
                        <span>{label}</span>
                        <span>{tagCounts[t]}</span>
                      </div>
                    ) : (
                      <Link
                        href={`/tags/${slug(t)}`}
                        className={topicClass(false)}
                        aria-label={`View posts tagged ${t}`}
                      >
                        <span>{label}</span>
                        <span className="text-[var(--sg-muted)]">{tagCounts[t]}</span>
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>

        <div className="min-w-0">
          <ul key={pathname} className="space-y-5">
            {displayPosts.map((post) => {
              const { path, date, title: postTitle, summary, tags, images } = post
              const thumb = Array.isArray(images) ? images[0] : images
              return (
                <li key={path}>
                  <article className="sg-card sg-card-link group relative grid overflow-hidden sm:grid-cols-[220px_minmax(0,1fr)]">
                    {thumb && (
                      <div className="relative aspect-video sm:aspect-auto sm:h-full">
                        <Image
                          src={thumb}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(min-width: 640px) 220px, 100vw"
                        />
                      </div>
                    )}
                    <div className="p-5 sm:col-start-2 md:p-6">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        {tags?.slice(0, 2).map((tag) => (
                          <span key={tag} className="relative z-10">
                            <Tag text={tag} />
                          </span>
                        ))}
                        <time
                          dateTime={date}
                          className="text-sm text-[var(--sg-muted)]"
                          suppressHydrationWarning
                        >
                          {formatDate(date, siteMetadata.locale)}
                        </time>
                      </div>
                      <h2 className="mt-3 text-xl leading-snug font-bold text-balance md:text-2xl">
                        <Link
                          href={`/${path}`}
                          className="text-[var(--sg-fg)] group-hover:text-[var(--sg-link)] after:absolute after:inset-0"
                        >
                          {postTitle}
                        </Link>
                      </h2>
                      <p className="mt-2 line-clamp-3 leading-relaxed text-[var(--sg-muted)]">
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
