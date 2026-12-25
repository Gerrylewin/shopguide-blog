'use client'

import { usePathname } from 'next/navigation'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import Logo from './Logo'
import siteMetadata from '@/data/siteMetadata'
import { SHOPIFY_APP_STORE_URL } from '@/data/shopifyApp'

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href === '/blog') {
    return pathname === '/blog' || pathname.startsWith('/blog/') || pathname.startsWith('/tags')
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function HeaderBar() {
  const pathname = usePathname() || '/'
  const isAdmin = pathname.startsWith('/admin')

  const navLinks = isAdmin
    ? [
        { href: '/admin/newsletter', title: 'Newsletter' },
        { href: '/admin/blog-votes', title: 'Reader votes' },
      ]
    : [
        { href: '/', title: 'Home' },
        ...headerNavLinks.filter(
          (link) =>
            link.href !== '/' && link.href !== '/tags' && link.href !== SHOPIFY_APP_STORE_URL
        ),
      ]

  return (
    <header className="px-5 md:px-8">
      <div className="flex min-h-20 items-center gap-6">
        <Link
          href={isAdmin ? '/admin/newsletter' : 'https://yourshopguide.com'}
          aria-label={siteMetadata.headerTitle}
          className="shrink-0"
        >
          <Logo />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const remote = /^https?:\/\//i.test(link.href)
            const active = !remote && isActivePath(pathname, link.href)
            return (
              <Link
                key={link.title}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                {...(remote ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {})}
                className={`rounded-full px-3.5 py-2 text-[0.9375rem] font-medium transition-colors ${
                  active
                    ? 'bg-[var(--sg-tint)] text-[var(--sg-link)]'
                    : 'text-[var(--sg-fg)] hover:text-[var(--sg-link)]'
                }`}
              >
                {link.title}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <SearchButton />
          <ThemeSwitch />
          {isAdmin ? (
            <span className="hidden text-sm text-[var(--sg-muted)] sm:block">Signed in</span>
          ) : (
            <Link
              href={SHOPIFY_APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sg-btn hidden px-5 py-2.5 text-sm sm:inline-flex"
            >
              Install
            </Link>
          )}
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
