import Link from '@/components/Link'
import FooterPaymentIcons from '@/components/FooterPaymentIcons'
import { footerColumns, footerPolicies, shopStoreUrl } from '@/data/footerContent'

/** Same footer as the storefront theme. Styles: css/footer.css, links: data/footerContent.ts. */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="sg-footer mt-10 w-full">
      <div className="sg-footer__top">
        {footerColumns.map((col) => (
          <div key={col.title} className="sg-footer__column">
            <h2 className="sg-footer__heading">
              <Link href={col.titleHref} target={col.titleTargetBlank ? '_blank' : undefined}>
                {col.title}
              </Link>
            </h2>
            <ul>
              {col.links.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="sg-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {col.button && (
              <a
                href={col.button.href}
                target="_blank"
                rel="noopener noreferrer"
                data-sg-cta="footer-free-audit"
                className="sg-footer__button"
              >
                {col.button.label}
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="sg-footer__row sg-footer__row--payment">
        <FooterPaymentIcons />
      </div>

      <div className="sg-footer__row">
        <div className="sg-footer__copyright">
          <ul className="sg-footer__policies">
            {footerPolicies.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>{p.label}</Link>
              </li>
            ))}
          </ul>
          <div>
            © {year}, <Link href={shopStoreUrl}>ShopGuide</Link>{' '}
            <Link
              href="https://www.shopify.com?utm_campaign=poweredby&utm_medium=shopify&utm_source=onlinestore"
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              Powered by Shopify
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
