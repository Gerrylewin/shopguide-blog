'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { formatDateIso } from '@/lib/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'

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
        {nextPage && <Link href={`/${basePath}/page/${currentPage + 1}`}>Next</Link>}
      </div>
    </nav>
  )
}

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const [searchValue, setSearchValue] = useState('')
  const filteredBlogPosts = posts.filter((post) => {
    const searchContent = post.title + post.summary + post.tags?.join(' ')
    return searchContent.toLowerCase().includes(searchValue.toLowerCase())
  })

  const displayPosts =
    initialDisplayPosts.length > 0 && !searchValue ? initialDisplayPosts : filteredBlogPosts

  return (
    <>
      <div className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)]">
          {title}
        </h1>
        <div className="relative mt-5 max-w-lg">
          <label>
            <span className="sr-only">Search articles</span>
            <input
              aria-label="Search articles"
              type="text"
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search articles"
              className="block w-full border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] px-4 py-2 text-[var(--sg-fg)] focus:border-[#2e9ab3] focus:ring-0 focus:outline-none"
            />
          </label>
        </div>
      </div>
      <ul>
        {!filteredBlogPosts.length && (
          <li className="px-5 py-6 text-[var(--sg-muted)]">No posts found.</li>
        )}
        {displayPosts.map((post) => {
          const { path, date, title: postTitle, summary, tags } = post
          return (
            <li key={path} className="border-b border-[var(--sg-line-strong)]">
              <article className="grid gap-4 px-5 py-6 md:grid-cols-[120px_minmax(0,1fr)] md:px-8">
                <time dateTime={date} className="font-mono text-xs text-[var(--sg-muted)]">
                  {formatDateIso(date)}
                </time>
                <div>
                  <div className="mb-2 flex flex-wrap">
                    {tags?.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                  <h3 className="font-heading text-2xl leading-8 font-bold tracking-tight">
                    <Link href={`/${path}`} className="text-[var(--sg-fg)]">
                      {postTitle}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--sg-muted)]">{summary}</p>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
      {pagination && pagination.totalPages > 1 && !searchValue && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </>
  )
}
