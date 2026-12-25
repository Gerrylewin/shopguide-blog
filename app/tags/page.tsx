import Link from '@/components/Link'
import { slug } from 'github-slugger'
import { getTagCounts } from '@/lib/tag-counts'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Tags', description: 'Things I blog about' })

export default async function Page() {
  const tagCounts = getTagCounts()
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  return (
    <div className="px-5 pt-10 pb-10 md:px-8 md:pt-14">
      <h1 className="text-4xl leading-none font-extrabold text-[var(--sg-fg)] md:text-6xl">Tags</h1>
      {tagKeys.length === 0 && <p className="py-6">No tags found.</p>}
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sortedTags.map((t) => (
          <li key={t}>
            <Link
              href={`/tags/${slug(t)}`}
              className="flex items-center justify-between gap-4 rounded-xl border border-[var(--sg-line)] bg-[var(--sg-surface)] px-5 py-3.5 text-[var(--sg-fg)] hover:bg-[var(--sg-tint)] hover:text-[var(--sg-link)]"
              aria-label={`View posts tagged ${t}`}
            >
              <span>{t.split('-').join(' ')}</span>
              <span className="text-sm text-[var(--sg-muted)]">{tagCounts[t]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
