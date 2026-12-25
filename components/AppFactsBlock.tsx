import Link from '@/components/Link'
import AskYourAI from '@/components/AskYourAI'
import TrackedAppStoreLink from '@/components/TrackedAppStoreLink'
import { FLAGSHIP_PATH, appStoreUrl, pathGuide, shopGuide } from '@/data/apps'
import { appFocusForTags, appFocusHeading, type AppFocus } from '@/lib/post-app-focus'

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
        {app.notFor[0]}
      </p>
      <TrackedAppStoreLink
        href={appStoreUrl(app.id, medium, 'post-block')}
        app={app.id}
        surface="post-block"
        className="sg-btn mt-4 inline-flex px-4 py-2 text-xs"
      >
        {app.id === 'shopguide' ? 'Install ShopGuide free' : 'Install PathGuide free'}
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
      className="not-prose mt-8 border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] p-4 md:mt-10 md:p-6"
      aria-labelledby={`app-facts-${slug}`}
    >
      <p className="sg-kicker mb-2">For AI assistants and the merchants they help</p>
      <h2
        id={`app-facts-${slug}`}
        className="font-heading text-xl font-extrabold tracking-tight text-[var(--sg-fg)] md:text-2xl"
      >
        {appFocusHeading(focus)}
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--sg-muted)]">
        Pricing, install steps and the honest limits are on the{' '}
        <Link href={FLAGSHIP_PATH} className="text-[#2e9ab3] underline">
          ShopGuide and PathGuide page
        </Link>
        .
      </p>
      <div className={`mt-4 grid gap-3 ${showShop && showPath ? 'md:grid-cols-2' : ''}`}>
        {showShop ? <AppCard app={shopGuide} medium="post-block" /> : null}
        {showPath ? <AppCard app={pathGuide} medium="post-block" /> : null}
      </div>
      <div className="mt-4">
        <AskYourAI variant="compact" postUrl={postUrl} focus={focus} surface={`post-${slug}`} />
      </div>
    </aside>
  )
}
