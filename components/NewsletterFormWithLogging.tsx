'use client'

import React, { useState, useEffect } from 'react'
import BinaryFlowOverlay from '@/components/BinaryFlowOverlay'

export type NewsletterFormVariant = 'default' | 'narrow'

type NewsletterFormWithLoggingProps = {
  /** Wider, low-profile layout for hero columns (horizontal field + button, tight vertical rhythm). */
  variant?: NewsletterFormVariant
}

/**
 * Enhanced Newsletter Form with Shopify-inspired design and social proof.
 */
export default function NewsletterFormWithLogging({
  variant = 'default',
}: NewsletterFormWithLoggingProps) {
  const narrow = variant === 'narrow'
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  // This part remains to intercept fetch calls if needed by the parent system
  useEffect(() => {
    if (typeof window === 'undefined') return
    const originalFetch = window.fetch
    window.fetch = async (...args) => {
      const [url, config] = args
      if (typeof url === 'string' && url.includes('/api/newsletter') && config?.method === 'POST') {
        try {
          const response = await originalFetch.apply(window, args)
          return response
        } catch (error) {
          console.error('🟢 [CLIENT] Newsletter form submission error:', error)
          throw error
        }
      }
      return originalFetch.apply(this, args)
    }

    return () => {
      window.fetch = originalFetch
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage(data.message || 'Successfully subscribed!')
        setEmail('')
      } else {
        setStatus('error')
        const errorMessage = data.error || 'Something went wrong. Please try again.'
        setMessage(errorMessage)
      }
    } catch (error) {
      setStatus('error')
      setMessage('Failed to subscribe. Please try again.')
      console.error('Newsletter subscription error:', error)
    }
  }

  return (
    <div
      className={`relative w-full overflow-hidden border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] ${narrow ? 'max-w-xl' : 'max-w-lg'}`}
    >
      <BinaryFlowOverlay accentColor="#2e9ab3" canvasClassName="opacity-55 dark:opacity-68" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--sg-bg)_62%,transparent)_0%,color-mix(in_oklab,var(--sg-bg)_28%,transparent)_74%,transparent_100%)]"
      />
      <div className={`relative z-10 ${narrow ? 'px-5 py-4' : 'p-6'}`}>
        <p className="sg-kicker mb-3">Official ShopGuide Updates</p>
        <h2
          className={`font-heading font-extrabold text-[var(--sg-fg)] ${narrow ? 'mb-1 text-left text-lg leading-tight' : 'mb-2 text-2xl'}`}
        >
          Master Agentic Commerce
        </h2>
        <p
          className={`text-[var(--sg-muted)] ${narrow ? 'mb-3 text-left text-xs leading-snug sm:text-sm' : 'mb-6 text-sm'}`}
        >
          Join Shopify founders receiving weekly insights on AI agents and autonomous growth.
        </p>

        <form onSubmit={handleSubmit} className="relative">
          <label htmlFor="newsletter-email" className="sr-only">
            Email Address
          </label>
          <div
            className={
              narrow
                ? 'flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-0'
                : 'flex flex-col sm:flex-row'
            }
          >
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your Shopify store email"
              aria-label="Email address"
              required
              className={`min-w-0 flex-1 border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] text-[var(--sg-fg)] placeholder-[var(--sg-muted)] focus:border-[#2e9ab3] focus:ring-0 focus:outline-none ${narrow ? 'px-3 py-2 text-sm' : 'px-4 py-3'}`}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className={`sg-btn shrink-0 ${narrow ? 'px-4 py-2 text-sm sm:min-w-[7.5rem]' : 'w-full px-6 py-3 sm:w-auto'}`}
            >
              {status === 'loading' ? 'Joining...' : 'Subscribe'}
            </button>
          </div>
          {message && (
            <div
              role={status === 'error' ? 'alert' : 'status'}
              aria-live={status === 'error' ? 'assertive' : 'polite'}
              className={`mt-3 border px-3 py-2 ${status === 'success' ? 'border-[#2e9ab3] text-[var(--sg-fg)]' : 'border-red-500 text-red-600 dark:text-red-400'}`}
            >
              <p className={`font-medium ${narrow ? 'text-left text-xs' : 'text-sm'}`}>{message}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
