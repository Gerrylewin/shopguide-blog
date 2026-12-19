import integrationsData from '@/data/integrationsData'
import Card from '@/components/Card'
import NewsletterFormWithLogging from '@/components/NewsletterFormWithLogging'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Integrations' })

export default function Integrations() {
  return (
    <>
      <div className="grid border-b border-[var(--sg-line-strong)] lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,36rem)]">
        <div className="border-b border-[var(--sg-line)] px-5 py-8 md:px-8 lg:border-r lg:border-b-0 lg:border-[var(--sg-line-strong)]">
          <p className="sg-kicker mb-3">Integrations</p>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)] md:text-5xl">
            Integrations
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--sg-muted)]">
            Discover powerful integrations for your Shopify store
          </p>
        </div>
        {siteMetadata.newsletter?.provider ? (
          <div className="flex items-center px-5 py-8 md:px-8">
            <NewsletterFormWithLogging variant="narrow" />
          </div>
        ) : null}
      </div>
      <div className="container py-8">
        <div className="-m-4 flex flex-wrap">
          {integrationsData.map((d) => (
            <Card
              key={d.title}
              title={d.title}
              description={d.description}
              imgSrc={d.imgSrc}
              href={d.href}
              target="_self"
            />
          ))}
        </div>
      </div>
    </>
  )
}
