'use client'

import React, { useState, useEffect } from 'react'
import Link from './Link'
import Image from './Image'
import { SHOPIFY_GREEN_WORDMARK_URL } from '@/lib/shopify-brand'
import { SHOPIFY_APP_STORE_URL } from '@/data/shopifyApp'
import BinaryFlowOverlay from '@/components/BinaryFlowOverlay'

/**
 * Redesigned BlogAd - More Professional, Shopify-focused.
 * Transitioning away from terminal-only to a mix of professional SaaS and Shopify App Store aesthetic.
 */
function BlogAdCard({
  centeredText = false,
  compact = false,
}: {
  centeredText?: boolean
  compact?: boolean
}) {
  const pad = compact ? 'p-4' : 'p-6'
  const headMb = compact ? 'mb-3' : 'mb-4'
  const iconBox = compact ? 'h-7 w-7' : 'h-8 w-8'
  const iconSvg = compact ? 'h-4 w-4' : 'h-5 w-5'
  const titleCls = compact
    ? 'mb-1.5 text-base font-extrabold text-gray-900 dark:text-gray-100'
    : 'mb-2 text-xl font-extrabold text-gray-900 dark:text-gray-100'
  const bodyCls = compact
    ? 'mb-4 text-xs leading-relaxed text-gray-600 dark:text-gray-400'
    : 'mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-400'
  const logoWrap = compact
    ? 'mb-4 border border-[var(--sg-line-strong)] bg-black p-3'
    : 'mb-6 border border-[var(--sg-line-strong)] bg-black p-4'
  const logoH = compact ? 'h-9' : 'h-12'
  const btnCls = compact
    ? 'sg-btn flex w-full items-center justify-center py-2 text-xs'
    : 'sg-btn flex w-full items-center justify-center py-3 text-sm'

  return (
    <div
      className={`group relative overflow-hidden border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] ${pad}`}
    >
      <BinaryFlowOverlay accentColor="#2e9ab3" canvasClassName="opacity-60 dark:opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--sg-bg)_58%,transparent)_0%,color-mix(in_oklab,var(--sg-bg)_22%,transparent)_72%,transparent_100%)]"
      />
      <div className="relative z-10">
        <div
          className={`${headMb} flex items-center justify-between ${compact ? 'gap-1' : 'gap-2'}`}
        >
          <div className="flex flex-shrink-0 items-center space-x-2">
            <div
              className={`flex ${iconBox} flex-shrink-0 items-center justify-center bg-[#2e9ab3] text-white`}
            >
              <svg className={iconSvg} fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
            </div>
            <span
              className={`font-bold tracking-widest whitespace-nowrap text-gray-500 uppercase ${compact ? 'text-[10px]' : 'text-xs'}`}
            >
              Agentic Tool
            </span>
          </div>
          <div
            className={`live-status-badge inline-flex flex-shrink-0 items-center whitespace-nowrap ${compact ? 'live-status-badge-compact gap-1 px-1 py-0.5 text-[8px]' : 'gap-1.5 px-2 py-1 text-[10px]'}`}
          >
            <span className="live-status-dot" aria-hidden="true">
              <span className="live-status-dot-ring" />
              <span className="live-status-dot-core" />
            </span>
            Live in App Store
          </div>
        </div>

        <div className={centeredText ? 'text-center' : undefined}>
          <h3 className={titleCls}>Deploy Your AI Agent</h3>
          <p className={bodyCls}>
            Scale your Shopify catalog with autonomous agents that guide customers to checkout 24/7.
          </p>
        </div>

        <div className={logoWrap}>
          <div className={`relative w-full ${logoH}`}>
            <Image src={SHOPIFY_GREEN_WORDMARK_URL} alt="Shopify" fill className="object-contain" />
          </div>
        </div>

        <Link
          href={SHOPIFY_APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={btnCls}
        >
          Install ShopGuide
          <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>

        <p
          className={`text-center font-medium tracking-tighter text-gray-400 uppercase ${compact ? 'mt-3 text-[9px]' : 'mt-4 text-[10px]'}`}
        >
          Free Trial Available • No Coding Required
        </p>
      </div>
    </div>
  )
}

export default function BlogAd() {
  const [showAd, setShowAd] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const totalScrollableHeight = documentHeight - windowHeight
      const scrollPercentage =
        totalScrollableHeight > 0 ? (scrollTop / totalScrollableHeight) * 100 : 0

      if (scrollPercentage >= 35) setShowAd(true)
      else setShowAd(false)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  // Sits outside the 1280px page frame (.sg-frame), never over the article. Its width shrinks to the
  // space right of the frame (max 15.5rem). From 1776px that space holds a 13.5rem card without the
  // header badge colliding; narrower screens get the in-article ad.
  return (
    <div className="hidden min-[1776px]:block">
      <div
        className={`blog-ad-floating fixed top-24 left-[calc(50%+640px+1rem)] z-40 w-[min(15.5rem,calc(50%-640px-2rem))] transition-all duration-500 ease-out ${
          showAd ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-12 opacity-0'
        }`}
      >
        <BlogAdCard compact />
      </div>
    </div>
  )
}

export function BlogAdInline() {
  return (
    <div
      className="blog-ad-inline not-prose mt-0"
      id="blog-ad-inline-mobile"
      style={{ display: 'none' }}
    >
      {/* Hidden only where the floating ad has room outside the page frame (see BlogAd). */}
      <div className="mx-auto mb-10 w-full max-w-lg min-[1776px]:hidden">
        <BlogAdCard centeredText />
      </div>
    </div>
  )
}

export function BlogAdInlineWithInsertion() {
  useEffect(() => {
    const insertAd = () => {
      const proseElements = document.querySelectorAll('.prose')
      const proseElement =
        Array.from(proseElements).find((el) => el.querySelector('h2') !== null) || proseElements[0]
      if (!proseElement) return

      const adElement = document.getElementById('blog-ad-inline-mobile')
      if (!adElement) return

      const faqHeading = Array.from(proseElement.querySelectorAll('h2')).find((heading) => {
        const text = heading.textContent?.trim().toLowerCase()
        return text === 'frequently asked questions' || text === 'faq'
      })

      if (faqHeading && faqHeading.parentNode) {
        adElement.style.display = 'block'
        faqHeading.parentNode.insertBefore(adElement, faqHeading)
      } else {
        // Keep ad in layout order (below vote, above Discuss/footer) — do not append to `.prose`
        adElement.style.display = 'block'
      }
    }

    insertAd()
  }, [])

  return <BlogAdInline />
}
