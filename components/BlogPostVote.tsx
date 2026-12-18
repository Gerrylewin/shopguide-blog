'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const VOTER_STORAGE_KEY = 'shopguide-blog-voter-id'
const voteStorageKey = (slug: string) => `shopguide-blog-vote:${slug}`

const SIDEBAR_SHELL =
  'blog-post-vote-sidebar not-prose w-full border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] px-3 py-3 transition-opacity duration-300 ease-out'

/** Mobile/tablet: base slot is after `.prose` in layout; if the post has an FAQ `h2`, we move this node before that heading (matches `BlogAdInlineWithInsertion`). */
const INLINE_SHELL =
  'blog-post-vote-inline not-prose relative mt-0 mb-8 w-full max-w-none border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] px-3 py-3 transition-opacity duration-300 ease-out md:hidden'

function getOrCreateVoterId(): string {
  if (typeof window === 'undefined') return ''
  try {
    let id = localStorage.getItem(VOTER_STORAGE_KEY)
    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
      id = crypto.randomUUID()
      localStorage.setItem(VOTER_STORAGE_KEY, id)
    }
    return id
  } catch {
    return ''
  }
}

function getStoredVote(slug: string): 'up' | 'down' | null {
  if (typeof window === 'undefined') return null
  try {
    const v = localStorage.getItem(voteStorageKey(slug))
    return v === 'up' || v === 'down' ? v : null
  } catch {
    return null
  }
}

const VOTE_UPDATE_EVENT = 'shopguide-vote-update'

function setStoredVote(slug: string, vote: 'up' | 'down') {
  try {
    localStorage.setItem(voteStorageKey(slug), vote)
  } catch {
    /* ignore */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(VOTE_UPDATE_EVENT, { detail: { slug } }))
  }
}

type Phase = 'ask' | 'thanks' | 'gone'

type Props = {
  slug: string
  variant?: 'floating' | 'inline' | 'sidebar'
}

const THANKS_VISIBLE_MS = 2600
const FADE_OUT_MS = 360

export default function BlogPostVote({ slug, variant = 'floating' }: Props) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const [phase, setPhase] = useState<Phase>('ask')
  const [fadeOut, setFadeOut] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const asideRef = useRef<HTMLElement>(null)

  /** Same FAQ `h2` detection as `BlogAdInlineWithInsertion` — insert vote before FAQ so it stays with the article, not below the accordion. */
  useLayoutEffect(() => {
    if (variant !== 'inline') return
    const el = asideRef.current
    if (!el) return

    const proseElements = document.querySelectorAll('.prose')
    const proseElement =
      Array.from(proseElements).find((p) => p.querySelector('h2') !== null) || proseElements[0]
    if (!proseElement) return

    const faqHeading = Array.from(proseElement.querySelectorAll('h2')).find((heading) => {
      const text = heading.textContent?.trim().toLowerCase()
      return text === 'frequently asked questions' || text === 'faq'
    })

    if (faqHeading?.parentNode) {
      faqHeading.parentNode.insertBefore(el, faqHeading)
    }
  }, [variant, slug])

  useLayoutEffect(() => {
    setFadeOut(false)
    setNotice(null)
    if (getStoredVote(slug)) {
      setPhase('gone')
    } else {
      setPhase('ask')
    }
  }, [slug])

  useEffect(() => {
    const onUpdate = (e: Event) => {
      const detail = (e as CustomEvent<{ slug: string }>).detail
      if (detail?.slug === slug && getStoredVote(slug)) {
        setPhase('gone')
      }
    }
    window.addEventListener(VOTE_UPDATE_EVENT, onUpdate)
    return () => window.removeEventListener(VOTE_UPDATE_EVENT, onUpdate)
  }, [slug])

  useEffect(() => {
    if (phase !== 'thanks') return
    const t1 = window.setTimeout(() => setFadeOut(true), THANKS_VISIBLE_MS)
    const t2 = window.setTimeout(() => {
      setPhase('gone')
      setFadeOut(false)
    }, THANKS_VISIBLE_MS + FADE_OUT_MS)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [phase])

  const submit = useCallback(
    async (vote: 'up' | 'down') => {
      if (submitting || phase !== 'ask') return
      const voterId = getOrCreateVoterId()
      if (!voterId) {
        setNotice('Unable to store your preference in this browser.')
        return
      }
      setSubmitting(true)
      setNotice(null)
      try {
        const res = await fetch(`${base}/api/blog-vote`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug, vote, voterId }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok) {
          setNotice(typeof data.error === 'string' ? data.error : 'Something went wrong.')
          return
        }
        setStoredVote(slug, vote)
        setPhase('thanks')
      } catch {
        setNotice('Could not reach the server. Try again later.')
      } finally {
        setSubmitting(false)
      }
    },
    [base, phase, slug, submitting]
  )

  if (phase === 'gone') {
    return null
  }

  const shellClass =
    variant === 'inline' ? INLINE_SHELL : variant === 'sidebar' ? SIDEBAR_SHELL : SIDEBAR_SHELL
  const fadeClass = fadeOut ? 'pointer-events-none opacity-0' : 'opacity-100'

  return (
    <aside
      ref={asideRef}
      className={`${shellClass} ${fadeClass}`}
      aria-label={phase === 'thanks' ? 'Feedback received' : 'Article feedback'}
      data-blog-post-vote
      data-phase={phase}
    >
      {phase === 'thanks' ? (
        <div className="space-y-1">
          <p
            className="text-sm font-semibold text-gray-900 dark:text-gray-100"
            role="status"
            aria-live="polite"
          >
            Thanks — your feedback was received.
          </p>
          <p className="text-xs leading-snug text-gray-600 dark:text-gray-400">
            Your vote has been saved. We appreciate you taking a moment to respond.
          </p>
        </div>
      ) : (
        <>
          <p className="sg-kicker">Was this helpful?</p>
          <div className="mt-3 grid grid-cols-2 border border-[var(--sg-line-strong)]">
            <button
              type="button"
              onClick={() => submit('up')}
              disabled={submitting}
              aria-label="Thumbs up"
              className={`border-r border-[var(--sg-line-strong)] px-2.5 py-2 text-xs font-semibold tracking-[0.12em] uppercase ${
                submitting
                  ? 'cursor-wait text-[var(--sg-muted)]'
                  : 'text-[var(--sg-fg)] hover:bg-[color-mix(in_oklab,#2e9ab3_12%,transparent)]'
              }`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => submit('down')}
              disabled={submitting}
              aria-label="Thumbs down"
              className={`px-2.5 py-2 text-xs font-semibold tracking-[0.12em] uppercase ${
                submitting
                  ? 'cursor-wait text-[var(--sg-muted)]'
                  : 'text-[var(--sg-fg)] hover:bg-[color-mix(in_oklab,#2e9ab3_12%,transparent)]'
              }`}
            >
              No
            </button>
          </div>
          {notice && (
            <p className="mt-2 text-xs text-red-600 dark:text-red-400" role="alert">
              {notice}
            </p>
          )}
        </>
      )}
    </aside>
  )
}
