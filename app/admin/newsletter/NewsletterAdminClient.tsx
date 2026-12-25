'use client'

import { useState, useMemo } from 'react'
import Link from '@/components/Link'
import { formatDate } from '@/lib/formatDate'
import siteMetadata from '@/data/siteMetadata'

interface Post {
  title: string
  slug: string
  date: string
  summary?: string
  images?: string[]
}

interface TrackingData {
  emailId: string
  postSlug: string
  postTitle: string
  sentAt: string
  sentTo: number
  opens: Array<{ email: string; openedAt: string }>
  clicks: Array<{ email: string; clickedAt: string; url: string }>
}

interface SendStatus {
  status: 'sending' | 'success' | 'error'
  data?: { sent?: number }
  error?: string
}

interface Props {
  posts: Post[]
  trackingData: TrackingData[]
}

export default function NewsletterAdminClient({ posts, trackingData }: Props) {
  const [sending, setSending] = useState<string | null>(null)
  const [sendStatus, setSendStatus] = useState<Record<string, SendStatus>>({})

  const handleSend = async (post: Post) => {
    const postSlug = post.slug
    setSending(postSlug)
    setSendStatus((prev) => ({ ...prev, [postSlug]: { status: 'sending' } }))

    try {
      const response = await fetch('/api/newsletter/send-post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: post.title,
          slug: postSlug,
          date: post.date,
          summary: post.summary,
          images: post.images,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSendStatus((prev) => ({
          ...prev,
          [postSlug]: {
            status: 'success',
            data: data,
          },
        }))
        setTimeout(() => {
          window.location.reload()
        }, 2000)
      } else {
        setSendStatus((prev) => ({
          ...prev,
          [postSlug]: {
            status: 'error',
            error: data.error || 'Failed to send newsletter',
          },
        }))
      }
    } catch (error) {
      setSendStatus((prev) => ({
        ...prev,
        [postSlug]: {
          status: 'error',
          error: 'Network error. Please try again.',
        },
      }))
    } finally {
      setSending(null)
    }
  }

  const trackingMap = useMemo(() => {
    return new Map(trackingData.map((t) => [t.postSlug, t]))
  }, [trackingData])

  return (
    <div>
      <div className="border-b border-[var(--sg-line-strong)] px-5 py-3">
        <p className="sg-kicker">Posts</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-[var(--sg-line-strong)] text-left">
              <th className="sg-kicker px-5 py-3 font-semibold">Post</th>
              <th className="sg-kicker px-4 py-3 font-semibold">Date</th>
              <th className="sg-kicker px-4 py-3 font-semibold">Sent</th>
              <th className="sg-kicker px-4 py-3 font-semibold">Opens</th>
              <th className="sg-kicker px-4 py-3 font-semibold">Clicks</th>
              <th className="sg-kicker px-5 py-3 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => {
              const postSlug = post.slug
              const stats = trackingMap.get(postSlug)
              const status = sendStatus[postSlug]
              const isSending = sending === postSlug

              return (
                <tr key={postSlug} className="border-b border-[var(--sg-line)] align-top">
                  <td className="px-5 py-4">
                    <Link
                      href={`/blog/${postSlug}`}
                      className="font-medium text-[var(--sg-fg)] hover:text-[var(--sg-link)]"
                    >
                      {post.title}
                    </Link>
                    <div className="mt-1 font-mono text-xs text-[var(--sg-muted)]">{postSlug}</div>
                    {status?.status === 'success' && (
                      <p className="mt-2 text-xs text-[var(--sg-link)]">
                        Sent successfully. {status.data?.sent} emails sent.
                      </p>
                    )}
                    {status?.status === 'error' && (
                      <p className="mt-2 text-xs text-red-600 dark:text-red-400">{status.error}</p>
                    )}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-[var(--sg-muted)]">
                    {formatDate(post.date, siteMetadata.locale)}
                  </td>
                  <td className="px-4 py-4 text-[var(--sg-fg)]">{stats ? stats.sentTo : '—'}</td>
                  <td className="px-4 py-4 text-[var(--sg-fg)]">
                    {stats ? stats.opens.length : '—'}
                  </td>
                  <td className="px-4 py-4 text-[var(--sg-fg)]">
                    {stats ? stats.clicks.length : '—'}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => handleSend(post)}
                      disabled={isSending || !!stats}
                      className={`px-3 py-2 text-[0.68rem] font-semibold tracking-[0.12em] uppercase ${
                        stats || isSending ? 'sg-btn' : 'sg-btn'
                      }`}
                    >
                      {isSending ? 'Sending...' : stats ? 'Already sent' : 'Send newsletter'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
