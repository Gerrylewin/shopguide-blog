'use client'

import React, { useState, useEffect } from 'react'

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
      className={`w-full rounded-2xl bg-[#0d0324] text-white dark:border dark:border-[var(--sg-line)] dark:bg-[var(--sg-surface)] ${narrow ? 'max-w-xl' : 'max-w-3xl'}`}
    >
      <div className={`${narrow ? 'p-6' : 'p-6 md:p-10'}`}>
        <p className="mb-3 text-sm font-semibold text-[#45c3de]">Official ShopGuide Updates</p>
        <h2
          className={`font-extrabold ${narrow ? 'mb-1 text-left text-xl leading-tight' : 'mb-2 text-3xl md:text-4xl'}`}
        >
          Master Agentic Commerce
        </h2>
        <p className={`text-white/75 ${narrow ? 'mb-4 text-left text-sm leading-snug' : 'mb-6'}`}>
          Join Shopify founders receiving weekly insights on AI agents and autonomous growth.
        </p>

        <form onSubmit={handleSubmit} className="relative">
          <label htmlFor="newsletter-email" className="sr-only">
            Email Address
          </label>
          <div
            className={
              narrow
                ? 'flex flex-col gap-2 sm:flex-row sm:items-stretch'
                : 'flex flex-col gap-3 sm:flex-row'
            }
          >
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              aria-label="Email address"
              required
              className={`min-w-0 flex-1 rounded-full border border-transparent bg-white text-[#0d0324] placeholder-[#5c5966] focus:border-[#45c3de] focus:ring-2 focus:ring-[#45c3de] focus:outline-none ${narrow ? 'px-4 py-2 text-sm' : 'px-5 py-3'}`}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#45c3de] font-semibold text-[#0d0324] transition-colors hover:bg-[#78d6ea] disabled:cursor-wait disabled:opacity-70 ${narrow ? 'px-4 py-2 text-sm sm:min-w-[7.5rem]' : 'w-full px-6 py-3 sm:w-auto'}`}
            >
              {status === 'loading' ? 'Joining...' : 'Subscribe'}
            </button>
          </div>
          {message && (
            <div
              role={status === 'error' ? 'alert' : 'status'}
              aria-live={status === 'error' ? 'assertive' : 'polite'}
              className={`mt-3 rounded-xl border px-4 py-2 ${status === 'success' ? 'border-[#45c3de] text-white' : 'border-red-400 text-red-300'}`}
            >
              <p className={`font-medium ${narrow ? 'text-left text-xs' : 'text-sm'}`}>{message}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
