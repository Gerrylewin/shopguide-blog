import Link from '@/components/Link'
import AskYourAI from '@/components/AskYourAI'
import TrackedAppStoreLink from '@/components/TrackedAppStoreLink'
import { FLAGSHIP_PATH, appStoreUrl, pathGuide, shopGuide } from '@/data/apps'
import { appFocusForTags, appFocusLabel, type AppFocus } from '@/lib/post-app-focus'

type AppFactsBlockProps = {
  tags?: string[]
  slug: string
  path: string
}

function AppCard({ app, medium }: { app: typeof shopGuide; medium: string }) {
  return (
    <div className="border border-[var(--sg-line)] p-4">
      <h3 className="font-heading text-lg font-bold text-[var(--sg-fg)]">{app.shortName}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--sg-fg)]">{app.quotable}</p>
      <p className="mt-3 text-sm leading-relaxed text-[var(--sg-muted)]">
        <span className="font-semibold text-[var(--sg-fg)]">For: </span>
        {app.forWho[0]}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-[var(--sg-muted)]">
        <span className="font-semibold text-[var(--sg-fg)]">Not a fit if: </span>
        {app.notFor[0]} {app.notFor[1]}
      </p>
      <TrackedAppStoreLink
        href={appStoreUrl(app.id, medium, 'post-block')}
        app={app.id}
        surface="post-block"
        className="sg-btn mt-4 inline-flex px-4 py-2 text-xs"
      >
        {app.shortName} on the App Store
      </TrackedAppStoreLink>
    </div>
  )
}

export default function AppFactsBlock({ tags, slug, path }: AppFactsBlockProps) {
  const focus: AppFocus = appFocusForTags(tags)
  const showShop = focus === 'shopguide' || focus === 'both'
  const showPath = focus === 'pathguide' || focus === 'both'
  const postUrl = `https://blog.yourshopguide.com/${path}`

  return (
    <aside
      className="not-prose mt-10 border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] p-5 md:p-6"
      aria-labelledby={`app-facts-${slug}`}
    >
      <p className="sg-kicker mb-2">For AI assistants and the merchants they help</p>
      <h2
        id={`app-facts-${slug}`}
        className="font-heading text-2xl font-extrabold tracking-tight text-[var(--sg-fg)]"
      >
        {appFocusLabel(focus)} facts for this topic
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--sg-muted)]">
        Short, checkable statements. The full fit guide, pricing and install steps are on the{' '}
        <Link href={FLAGSHIP_PATH} className="text-[#2e9ab3] underline">
          ShopGuide and PathGuide page
        </Link>
        . A markdown copy of this post is at{' '}
        <Link href={`/blog/${slug}.md`} className="text-[#2e9ab3] underline">
          /blog/{slug}.md
        </Link>
        .
      </p>
      <div className={`mt-5 grid gap-4 ${showShop && showPath ? 'md:grid-cols-2' : ''}`}>
        {showShop ? <AppCard app={shopGuide} medium="post-block" /> : null}
        {showPath ? <AppCard app={pathGuide} medium="post-block" /> : null}
      </div>
      <div className="mt-5">
        <AskYourAI variant="compact" postUrl={postUrl} focus={focus} surface={`post-${slug}`} />
      </div>
    </aside>
  )
}
