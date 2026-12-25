import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import Link from '@/components/Link'
import { getAllBlogVoteCountRows, isBlogVoteStorageAvailable } from '@/lib/cloudflare-d1'

export const dynamic = 'force-dynamic'

type Row = {
  slug: string
  title: string
  path: string
  thumbsUp: number
  thumbsDown: number
  net: number
  total: number
  pctHelpful: number | null
}

function AdminVotesHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="grid border-b border-[var(--sg-line-strong)] md:grid-cols-[220px_minmax(0,1fr)]">
      <div className="border-b border-[var(--sg-line)] px-5 py-6 md:border-r md:border-b-0 md:border-[var(--sg-line-strong)]">
        <p className="sg-kicker">Admin</p>
      </div>
      <div className="px-5 py-6 md:px-8">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)]">
          {title}
        </h1>
        <p className="mt-2 text-[var(--sg-muted)]">{description}</p>
        <div className="mt-3 flex gap-4 text-sm">
          <Link
            href="/admin/newsletter"
            className="text-[var(--sg-muted)] hover:text-[var(--sg-link)]"
          >
            Newsletter
          </Link>
          <Link href="/admin/blog-votes" className="text-[var(--sg-link)]">
            Reader votes
          </Link>
        </div>
      </div>
    </div>
  )
}

export default async function BlogVotesAdminPage() {
  if (!isBlogVoteStorageAvailable()) {
    return (
      <div>
        <AdminVotesHeader
          title="Reader votes"
          description="Thumbs up/down collected from post pages. Admin routes require signing in with Clerk."
        />
        <div className="px-5 py-8 md:px-8">
          <p className="text-[var(--sg-muted)]">
            Blog vote D1 is not configured. Add{' '}
            <code className="border border-[var(--sg-line)] px-1">CLOUDFLARE_ACCOUNT_ID</code>,{' '}
            <code className="border border-[var(--sg-line)] px-1">CLOUDFLARE_D1_DATABASE_ID</code>,
            and either{' '}
            <code className="border border-[var(--sg-line)] px-1">
              CLOUDFLARE_API_TOKEN_BLOG_VOTES
            </code>{' '}
            (dedicated token for voting) or{' '}
            <code className="border border-[var(--sg-line)] px-1">CLOUDFLARE_API_TOKEN</code>{' '}
            (shared with newsletter when the vote-specific token is unset).
          </p>
        </div>
      </div>
    )
  }

  const isProduction = process.env.NODE_ENV === 'production'
  const publishedPosts = isProduction ? allBlogs.filter((p) => p.draft !== true) : allBlogs
  const posts = allCoreContent(sortPosts(publishedPosts))

  let countRows: Awaited<ReturnType<typeof getAllBlogVoteCountRows>> = []
  let loadError: string | null = null
  try {
    countRows = await getAllBlogVoteCountRows()
  } catch (e) {
    loadError = e instanceof Error ? e.message : String(e)
  }

  if (loadError) {
    return (
      <div>
        <AdminVotesHeader
          title="Reader votes"
          description="Thumbs up/down collected from post pages."
        />
        <div className="px-5 py-8 md:px-8">
          <p className="text-red-600 dark:text-red-400">{loadError}</p>
          <p className="mt-4 text-sm text-[var(--sg-muted)]">
            Create a Cloudflare API token with{' '}
            <strong className="text-[var(--sg-fg)]">Account → D1 → Edit</strong> for the account
            that owns your D1 database (not D1 Read). Confirm{' '}
            <code className="border border-[var(--sg-line)] px-1">CLOUDFLARE_ACCOUNT_ID</code>{' '}
            matches Workers dashboard → your account ID, and{' '}
            <code className="border border-[var(--sg-line)] px-1">CLOUDFLARE_D1_DATABASE_ID</code>{' '}
            is the database UUID. Docs:{' '}
            <a
              className="text-[var(--sg-link)] underline"
              href="https://developers.cloudflare.com/d1/tutorials/import-to-d1-with-rest-api/"
            >
              D1 REST API token setup
            </a>
            .
          </p>
        </div>
      </div>
    )
  }

  const countMap = new Map(countRows.map((r) => [r.slug, r]))

  const merged: Row[] = posts.map((p) => {
    const r = countMap.get(p.slug)
    const thumbsUp = r?.thumbsUp ?? 0
    const thumbsDown = r?.thumbsDown ?? 0
    const total = thumbsUp + thumbsDown
    const net = thumbsUp - thumbsDown
    const pctHelpful = total > 0 ? Math.round((thumbsUp / total) * 100) : null
    return {
      slug: p.slug,
      title: p.title,
      path: p.path,
      thumbsUp,
      thumbsDown,
      net,
      total,
      pctHelpful,
    }
  })

  merged.sort((a, b) => {
    if (b.net !== a.net) return b.net - a.net
    if (b.total !== a.total) return b.total - a.total
    return a.title.localeCompare(b.title)
  })

  const totals = merged.reduce(
    (acc, r) => {
      acc.up += r.thumbsUp
      acc.down += r.thumbsDown
      return acc
    },
    { up: 0, down: 0 }
  )
  const allTotal = totals.up + totals.down

  return (
    <div>
      <AdminVotesHeader
        title="Reader votes"
        description="Thumbs up/down collected from post pages. Higher net means more readers found the post helpful. Admin routes require signing in with Clerk."
      />

      <div className="grid grid-cols-1 border-b border-[var(--sg-line-strong)] md:grid-cols-3">
        <div className="border-b border-[var(--sg-line)] px-5 py-5 md:border-r md:border-b-0">
          <p className="sg-kicker">Helpful votes</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--sg-fg)]">{totals.up}</p>
        </div>
        <div className="border-b border-[var(--sg-line)] px-5 py-5 md:border-r md:border-b-0">
          <p className="sg-kicker">Not helpful</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--sg-fg)]">{totals.down}</p>
        </div>
        <div className="px-5 py-5">
          <p className="sg-kicker">All responses</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--sg-fg)]">{allTotal}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--sg-line-strong)]">
              <th className="sg-kicker px-5 py-3 text-left">Post</th>
              <th className="sg-kicker px-4 py-3 text-right">Up</th>
              <th className="sg-kicker px-4 py-3 text-right">Down</th>
              <th className="sg-kicker px-4 py-3 text-right">Net</th>
              <th className="sg-kicker px-4 py-3 text-right">% helpful</th>
              <th className="sg-kicker px-5 py-3 text-right">Responses</th>
            </tr>
          </thead>
          <tbody>
            {merged.map((row) => (
              <tr key={row.slug} className="border-b border-[var(--sg-line)]">
                <td className="px-5 py-3">
                  <Link
                    href={`/${row.path}`}
                    className="font-medium text-[var(--sg-fg)] hover:text-[var(--sg-link)]"
                  >
                    {row.title}
                  </Link>
                  <div className="mt-0.5 font-mono text-xs text-[var(--sg-muted)]">{row.slug}</div>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">{row.thumbsUp}</td>
                <td className="px-4 py-3 text-right tabular-nums">{row.thumbsDown}</td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {row.net > 0 ? '+' : ''}
                  {row.net}
                </td>
                <td className="px-4 py-3 text-right text-[var(--sg-muted)] tabular-nums">
                  {row.pctHelpful !== null ? `${row.pctHelpful}%` : '—'}
                </td>
                <td className="px-5 py-3 text-right text-[var(--sg-muted)] tabular-nums">
                  {row.total}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
