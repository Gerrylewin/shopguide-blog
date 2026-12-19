import Link from '@/components/Link'
import Tag from '@/components/Tag'
import { slug } from 'github-slugger'
import { getTagCounts } from '@/lib/tag-counts'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Tags', description: 'Things I blog about' })

export default async function Page() {
  const tagCounts = getTagCounts()
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  return (
    <div className="grid md:grid-cols-[220px_minmax(0,1fr)]">
      <div className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:border-r md:border-b-0">
        <p className="sg-kicker mb-3">Index</p>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)]">
          Tags
        </h1>
      </div>
      <div>
        {tagKeys.length === 0 && <p className="px-5 py-6">No tags found.</p>}
        {sortedTags.map((t) => (
          <div
            key={t}
            className="flex items-center justify-between border-b border-[var(--sg-line)] px-5 py-3 md:px-8"
          >
            <Tag text={t} />
            <Link
              href={`/tags/${slug(t)}`}
              className="text-sm text-[var(--sg-muted)]"
              aria-label={`View posts tagged ${t}`}
            >
              {tagCounts[t]}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
