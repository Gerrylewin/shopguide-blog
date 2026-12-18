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
  <div className="md max-w-[544px] p-4 md:w-1/2">
    <div className={`${imgSrc && 'h-full'} overflow-hidden border border-[var(--sg-line-strong)]`}>
      {imgSrc &&
        (href ? (
          <Link href={href} target={target} aria-label={`Link to ${title}`}>
            <Image
              alt={title}
              src={imgSrc}
              className="object-cover object-center md:h-36 lg:h-48"
              width={544}
              height={306}
            />
          </Link>
        ) : (
          <Image
            alt={title}
            src={imgSrc}
            className="object-cover object-center md:h-36 lg:h-48"
            width={544}
            height={306}
          />
        ))}
      <div className="border-t border-[var(--sg-line)] p-6">
        <h2 className="font-heading mb-3 text-2xl leading-8 font-bold tracking-tight">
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
            className="text-base leading-6 font-medium text-[#2e9ab3] hover:underline"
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
