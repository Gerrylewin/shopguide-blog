import Image from './Image'
import Link from './Link'

interface CardProps {
  title: string
  description: string
  imgSrc?: string
  href?: string
  target?: string
}

const Card = ({ title, description, imgSrc, href, target }: CardProps) => (
  <div className="p-3 md:w-1/2 lg:w-1/3">
    <div className="sg-card h-full overflow-hidden">
      {imgSrc &&
        (href ? (
          <Link href={href} target={target} aria-label={`Link to ${title}`}>
            <Image
              alt={title}
              src={imgSrc}
              className="aspect-video w-full object-cover object-center"
              width={544}
              height={306}
            />
          </Link>
        ) : (
          <Image
            alt={title}
            src={imgSrc}
            className="aspect-video w-full object-cover object-center"
            width={544}
            height={306}
          />
        ))}
      <div className="p-6">
        <h2 className="font-heading mb-3 text-2xl leading-7 font-bold tracking-tight">
          {href ? (
            <Link href={href} target={target} aria-label={`Link to ${title}`}>
              {title}
            </Link>
          ) : (
            title
          )}
        </h2>
        <p className="prose mb-3 max-w-none text-[var(--sg-muted)]">{description}</p>
        {href && (
          <Link
            href={href}
            target={target}
            className="text-base leading-6 font-medium text-[var(--sg-link)] hover:underline"
            aria-label={`Link to ${title}`}
          >
            Learn more &rarr;
          </Link>
        )}
      </div>
    </div>
  </div>
)

export default Card
