'use client'

import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react'
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock'
import { Fragment, useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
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
        className="focus-visible:ring-primary-500 focus-visible:ring-2 focus-visible:outline-none lg:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-8 w-8 text-[var(--sg-fg)] hover:text-[var(--sg-link)]"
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
              <div className="flex min-h-20 items-center px-5">
                <Link
                  href="https://yourshopguide.com"
                  aria-label={siteMetadata.headerTitle}
                  className="shrink-0"
                  onClick={onToggleNav}
                >
                  <Logo />
                </Link>
                <button
                  className="ml-auto flex h-11 w-11 items-center justify-center rounded-full text-[var(--sg-fg)] hover:text-[var(--sg-link)] focus-visible:ring-2 focus-visible:ring-[#2e9ab3] focus-visible:outline-none"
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
                className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 py-2"
              >
                {headerNavLinks.map((link) => {
                  const remote = /^https?:\/\//i.test(link.href)
                  const active = !remote && isActivePath(pathname, link.href)
                  return (
                    <Link
                      key={link.title}
                      href={link.href}
                      {...(remote ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {})}
                      className={`flex items-center rounded-xl px-4 py-3.5 text-lg font-semibold ${
                        active
                          ? 'bg-[var(--sg-tint)] text-[var(--sg-link)]'
                          : 'text-[var(--sg-fg)] hover:bg-[color-mix(in_oklab,var(--sg-fg)_4%,transparent)] hover:text-[var(--sg-link)]'
                      }`}
                      onClick={onToggleNav}
                    >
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
