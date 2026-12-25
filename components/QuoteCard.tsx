'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from '@/components/Link'
import { SHOPIFY_BAG_MARK_PATH } from '@/lib/shopify-brand'

/**
 * Known-person fallback photos, keyed by a lowercase substring matched against the
 * attribution string. Lets any <QuoteCard> for a recurring speaker show their photo
 * without every post having to repeat the `image` prop.
 */
const KNOWN_ATTRIBUTION_IMAGES: Array<{ match: string; image: string }> = [
  {
    match: 'harley finkelstein',
    image:
      'https://assets.cdn.filesafe.space/YwFixzedrximlLRmcQo3/media/69c202083e56b97ca6a4c866.jpg',
  },
  {
    match: 'lütke',
    image:
      'https://assets.cdn.filesafe.space/YwFixzedrximlLRmcQo3/media/69c93875e5ae5af48d3c8197.jpg',
  },
  {
    match: 'lutke',
    image:
      'https://assets.cdn.filesafe.space/YwFixzedrximlLRmcQo3/media/69c93875e5ae5af48d3c8197.jpg',
  },
  {
    match: 'john collison',
    image:
      'https://assets.cdn.filesafe.space/YwFixzedrximlLRmcQo3/media/69d171daa7dcb4cff08f69db.jpeg',
  },
  {
    match: 'emily glassberg sands',
    image:
      'https://assets.cdn.filesafe.space/YwFixzedrximlLRmcQo3/media/69e052d0db7c222f717d6aff.jpg',
  },
  {
    match: 'nora zukauskaite',
    image:
      'https://assets.cdn.filesafe.space/YwFixzedrximlLRmcQo3/media/69ca66f65216dffd6ea12490.jpg',
  },
]

function knownAttributionImage(attribution: string): string | undefined {
  const lower = attribution.toLowerCase()
  return KNOWN_ATTRIBUTION_IMAGES.find(({ match }) => lower.includes(match))?.image
}

function isShopifyOfficialAttribution(attribution: string): boolean {
  return attribution.toLowerCase().includes('shopify official')
}

/** Root-relative public URLs need BASE_PATH in client components (matches components/Image.tsx). */
function publicAssetUrl(src: string): string {
  if (src.startsWith('https://') || src.startsWith('http://') || src.startsWith('data:')) {
    return src
  }
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  return src.startsWith('/') ? `${base}${src}` : src
}

interface QuoteCardProps {
  quote: string
  attribution: string
  source?: string
  sourceLabel?: string
  caption?: string
  image?: string
  /** Reserved for future avatar treatments; avatars are always full color. */
  imageVivid?: boolean
}

export default function QuoteCard({
  quote,
  attribution,
  source,
  sourceLabel,
  caption,
  image,
  imageVivid: _imageVivid,
}: QuoteCardProps) {
  const resolvedImage =
    image ??
    (isShopifyOfficialAttribution(attribution)
      ? SHOPIFY_BAG_MARK_PATH
      : knownAttributionImage(attribution))
  const resolvedImageUrl = resolvedImage ? publicAssetUrl(resolvedImage) : undefined
  const attributionEl: ReactNode = source ? (
    <Link href={source} className="font-bold text-[var(--sg-link)] underline underline-offset-4">
      {attribution}
    </Link>
  ) : (
    <span className="font-bold tracking-tight text-[var(--sg-fg)]">{attribution}</span>
  )

  const sourceLabelEl: ReactNode =
    sourceLabel && source ? (
      <Link
        href={source}
        className="font-medium text-[var(--sg-link)] underline underline-offset-4"
      >
        {sourceLabel}
      </Link>
    ) : sourceLabel ? (
      <span className="text-sm text-[var(--sg-muted)]">{sourceLabel}</span>
    ) : null

  return (
    <figure className="group/card not-prose my-12">
      <blockquote className="sg-card px-6 py-6 md:px-8 md:py-7" cite={source}>
        <p className="font-heading text-xl leading-snug font-semibold tracking-tight text-[var(--sg-fg)] md:text-2xl">
          {quote}
        </p>
        <footer className="mt-6 flex flex-col gap-x-3 gap-y-4 border-t border-[var(--sg-line)] pt-4 not-italic sm:flex-row sm:items-center">
          <div className="flex items-center gap-x-3">
            {resolvedImageUrl && (
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <Image
                  src={resolvedImageUrl}
                  alt=""
                  aria-label={attribution}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              </span>
            )}
            {attributionEl}
          </div>
          {sourceLabelEl != null && (
            <div className="flex items-center gap-x-2">{sourceLabelEl}</div>
          )}
        </footer>
      </blockquote>

      {caption && (
        <figcaption className="mt-3 text-sm text-[var(--sg-muted)]">{caption}</figcaption>
      )}
    </figure>
  )
}
