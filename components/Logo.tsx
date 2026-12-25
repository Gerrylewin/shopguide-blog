import NextImage from 'next/image'

/** The official wordmark (designer-guide, brands/shopguide/assets). Never retype or redraw it. */
export default function Logo() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  return (
    <>
      <NextImage
        src={`${base}/static/images/shopguide-logo-dark.png`}
        alt="ShopGuide"
        width={126}
        height={36}
        className="block dark:hidden"
        priority
      />
      <NextImage
        src={`${base}/static/images/shopguide-logo-light.png`}
        alt="ShopGuide"
        width={126}
        height={36}
        className="hidden dark:block"
      />
    </>
  )
}
