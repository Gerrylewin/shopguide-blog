'use client'

import { usePathname } from 'next/navigation'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import NextImage from 'next/image'
import siteMetadata from '@/data/siteMetadata'

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href === '/blog') {
    return pathname === '/blog' || pathname.startsWith('/blog/') || pathname.startsWith('/tags')
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function HeaderBar({ postCount }: { postCount: number }) {
  const pathname = usePathname() || '/'
  const isAdmin = pathname.startsWith('/admin')
  const isPost = pathname.startsWith('/blog/') && !pathname.startsWith('/blog/page')
  const metaLabel = isAdmin ? 'Signed in' : isPost ? 'Post' : `${postCount} posts`

  const navLinks = isAdmin
    ? [
        { href: '/admin/newsletter', title: 'Newsletter' },
        { href: '/admin/blog-votes', title: 'Reader votes' },
      ]
    : [
        { href: '/', title: 'Home' },
        ...headerNavLinks.filter((link) => link.href !== '/' && link.href !== '/tags'),
      ]

  return (
    <header className="border-b border-[var(--sg-line-strong)]">
      <div className="flex min-h-14 items-stretch">
        <Link
          href={isAdmin ? '/admin/newsletter' : 'https://yourshopguide.com'}
          aria-label={siteMetadata.headerTitle}
          className="flex items-center gap-2 border-r border-[var(--sg-line-strong)] px-4 py-3"
        >
          <NextImage
            src="/static/images/shopguide-logo-new.png"
            alt="ShopGuide Logo"
            width={28}
            height={23}
            className="block"
            priority
          />
          <span className="font-heading text-sm font-semibold tracking-tight">ShopGuide</span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-stretch sm:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const remote = /^https?:\/\//i.test(link.href)
            const active = !remote && isActivePath(pathname, link.href)
            return (
              <Link
                key={link.title}
                href={link.href}
                {...(remote ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {})}
                className={`font-heading flex items-center border-r border-[var(--sg-line-strong)] px-3 text-[0.68rem] font-semibold tracking-[0.14em] uppercase ${
                  active
                    ? 'bg-[var(--sg-fg)] text-[var(--sg-bg)]'
                    : 'text-[var(--sg-fg)] hover:bg-[color-mix(in_oklab,var(--sg-fg)_6%,transparent)]'
                }`}
              >
                {link.title}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex items-stretch">
          <div className="flex items-center gap-3 border-l border-[var(--sg-line-strong)] px-3">
            <SearchButton />
            <ThemeSwitch />
            <MobileNav />
          </div>
          <div className="font-heading hidden items-center border-l border-[var(--sg-line-strong)] px-4 text-[0.68rem] font-semibold tracking-[0.14em] text-[var(--sg-muted)] uppercase sm:flex">
            {metaLabel}
          </div>
        </div>
      </div>
    </header>
  )
}
