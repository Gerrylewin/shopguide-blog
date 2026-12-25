import integrationsData from '@/data/integrationsData'
import Card from '@/components/Card'
import NewsletterFormWithLogging from '@/components/NewsletterFormWithLogging'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Integrations' })

export default function Integrations() {
  return (
    <>
      <div className="grid items-center lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,36rem)]">
        <div className="px-5 pt-10 pb-4 md:px-8 md:pt-14">
          <h1 className="text-4xl leading-none font-extrabold text-[var(--sg-fg)] md:text-6xl">
            Integrations
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-[var(--sg-muted)]">
            Discover powerful integrations for your Shopify store
          </p>
        </div>
        {siteMetadata.newsletter?.provider ? (
          <div className="flex items-center px-5 py-8 md:px-8">
            <NewsletterFormWithLogging variant="narrow" />
          </div>
        ) : null}
      </div>
      <div className="px-5 py-8 md:px-8">
        <div className="-m-3 flex flex-wrap">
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
