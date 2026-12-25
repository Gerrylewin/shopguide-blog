import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Projects' })

export default function Projects() {
  return (
    <>
      <div>
        <div className="border-b border-[var(--sg-line-strong)] px-5 py-8 md:px-8">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[var(--sg-fg)]">
            Projects
          </h1>
          <p className="mt-3 text-base leading-7 text-[var(--sg-muted)]">
            Showcase your projects with a hero image (16 x 9)
          </p>
        </div>
        <div className="px-5 py-8 md:px-8">
          <div className="-m-3 flex flex-wrap">
            {projectsData.map((d) => (
              <Card
                key={d.title}
                title={d.title}
                description={d.description}
                imgSrc={d.imgSrc}
                href={d.href}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
