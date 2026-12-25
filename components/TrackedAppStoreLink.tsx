'use client'

import type { ReactNode } from 'react'
import { trackEvent } from '@/lib/track-event'

type TrackedAppStoreLinkProps = {
  href: string
  app: 'shopguide' | 'pathguide'
  surface: string
  className?: string
  children: ReactNode
}

export default function TrackedAppStoreLink({
  href,
  app,
  surface,
  className,
  children,
}: TrackedAppStoreLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackEvent('app_store_click', { app, surface })}
    >
      {children}
    </a>
  )
}
