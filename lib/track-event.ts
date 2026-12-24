'use client'

import posthog from 'posthog-js'

type EventProps = Record<string, string | number | boolean | undefined>

export function trackEvent(name: string, props: EventProps = {}) {
  if (typeof window === 'undefined') return
  const host = window.location.host
  if (host.includes('localhost') || host.includes('127.0.0.1')) return

  if (typeof posthog?.capture === 'function') {
    posthog.capture(name, props)
  }

  const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag
  if (typeof gtag === 'function') {
    gtag('event', name, props)
  }
}
