'use client'

import { useMemo, useState } from 'react'
import { buildFitPrompt, unverifiedAssistantsNote, verifiedAssistants } from '@/lib/ai-prompt'
import type { AppFocus } from '@/lib/post-app-focus'
import { trackEvent } from '@/lib/track-event'

type AskYourAIProps = {
  variant?: 'full' | 'compact'
  postUrl?: string
  focus?: AppFocus
  surface: string
}

export default function AskYourAI({ variant = 'full', postUrl, focus, surface }: AskYourAIProps) {
  const prompt = useMemo(() => buildFitPrompt({ postUrl, focus }), [postUrl, focus])
  const [copied, setCopied] = useState(false)
  const compact = variant === 'compact'

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      trackEvent('ask_ai_copy_prompt', { surface })
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      className={`border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] ${compact ? 'p-4' : 'p-5 md:p-6'}`}
      aria-labelledby={`ask-ai-heading-${surface}`}
    >
      <p className="sg-kicker mb-2">Ask your AI</p>
      <h2
        id={`ask-ai-heading-${surface}`}
        className={`font-heading font-extrabold tracking-tight text-[var(--sg-fg)] ${compact ? 'text-xl' : 'text-2xl md:text-3xl'}`}
      >
        Get an honest fit check for your store
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--sg-muted)] md:text-base">
        Read the prompt first. Then copy it, or open ChatGPT or Grok with the same text. Those two
        accepted a prompt in the URL when this page was checked. Other assistants can still use the
        copied prompt.
      </p>
      <label
        className="mt-4 block text-sm font-semibold text-[var(--sg-fg)]"
        htmlFor={`ask-ai-prompt-${surface}`}
      >
        Exact prompt
      </label>
      <textarea
        id={`ask-ai-prompt-${surface}`}
        readOnly
        value={prompt}
        rows={compact ? 6 : 8}
        className="mt-2 w-full border border-[var(--sg-line-strong)] bg-[var(--sg-bg)] p-3 text-sm leading-relaxed text-[var(--sg-fg)]"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copyPrompt} className="sg-btn px-4 py-2 text-xs">
          {copied ? 'Copied' : 'Copy prompt'}
        </button>
        {verifiedAssistants.map((assistant) => (
          <a
            key={assistant.id}
            href={assistant.buildUrl(prompt)}
            target="_blank"
            rel="noopener noreferrer"
            className="sg-btn-ghost px-4 py-2 text-xs"
            onClick={() =>
              trackEvent('ask_ai_open_assistant', { surface, assistant: assistant.id })
            }
          >
            Open {assistant.name}
          </a>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--sg-muted)]">
        {unverifiedAssistantsNote}
      </p>
    </section>
  )
}
