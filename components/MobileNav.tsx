'use client'

import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react'
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock'
import { Fragment, useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import NextImage from 'next/image'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'

function isActivePath(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  if (href === '/blog') {
    return pathname === '/blog' || pathname.startsWith('/blog/') || pathname.startsWith('/tags')
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)
  const navRef = useRef(null)
  const pathname = usePathname() || '/'

  const onToggleNav = () => {
    setNavShow((status) => {
      if (status) {
        enableBodyScroll(navRef.current)
      } else {
        // Prevent scrolling
        disableBodyScroll(navRef.current)
      }
      return !status
    })
  }

  useEffect(() => {
    return clearAllBodyScrollLocks
  })

  return (
    <>
      <button
        aria-label="Toggle Menu"
        aria-expanded={navShow}
        onClick={onToggleNav}
        className="focus-visible:ring-primary-500 focus-visible:ring-2 focus-visible:outline-none sm:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-8 w-8 text-[var(--sg-fg)] hover:text-[#2e9ab3]"
        >
          <path
            fillRule="evenodd"
            d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <Transition appear show={navShow} as={Fragment} unmount={false}>
        <Dialog as="div" onClose={onToggleNav} unmount={false}>
          <TransitionChild
            as={Fragment}
            enter="transition ease-in-out duration-200 transform"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition ease-in duration-150 transform"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
            unmount={false}
          >
            <DialogPanel className="fixed inset-0 z-70 flex h-full w-full flex-col bg-[var(--sg-bg)]">
              <div className="flex min-h-14 items-stretch border-b border-[var(--sg-line-strong)]">
                <Link
                  href="https://yourshopguide.com"
                  aria-label={siteMetadata.headerTitle}
                  className="flex items-center gap-2 border-r border-[var(--sg-line-strong)] px-4 py-3"
                  onClick={onToggleNav}
                >
                  <NextImage
                    src="/static/images/shopguide-logo-new.png"
                    alt="ShopGuide Logo"
                    width={28}
                    height={23}
                    className="block"
                  />
                  <span className="font-heading text-sm font-semibold tracking-tight text-[var(--sg-fg)]">
                    ShopGuide
                  </span>
                </Link>
                <button
                  className="ml-auto flex w-14 items-center justify-center border-l border-[var(--sg-line-strong)] text-[var(--sg-fg)] hover:text-[#2e9ab3] focus-visible:ring-2 focus-visible:ring-[#2e9ab3] focus-visible:outline-none"
                  aria-label="Close Menu"
                  onClick={onToggleNav}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-6 w-6"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>

              <nav
                ref={navRef}
                aria-label="Mobile"
                className="flex min-h-0 flex-1 flex-col overflow-y-auto"
              >
                {headerNavLinks.map((link) => {
                  const remote = /^https?:\/\//i.test(link.href)
                  const active = !remote && isActivePath(pathname, link.href)
                  return (
                    <Link
                      key={link.title}
                      href={link.href}
                      {...(remote ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {})}
                      className={`font-heading flex items-center border-b border-[var(--sg-line)] px-5 py-4 text-[0.78rem] font-semibold tracking-[0.14em] uppercase ${
                        active
                          ? 'bg-[color-mix(in_oklab,#2e9ab3_12%,var(--sg-bg))] text-[#2e9ab3]'
                          : 'text-[var(--sg-fg)] hover:bg-[color-mix(in_oklab,var(--sg-fg)_4%,transparent)] hover:text-[#2e9ab3]'
                      }`}
                      onClick={onToggleNav}
                    >
                      {active ? (
                        <span aria-hidden="true" className="mr-3 h-4 w-0.5 bg-[#2e9ab3]" />
                      ) : (
                        <span aria-hidden="true" className="mr-3 h-4 w-0.5 bg-transparent" />
                      )}
                      {link.title}
                    </Link>
                  )
                })}
              </nav>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileNav
