import { ReactNode } from 'react'

export default function TeamAvatarGlow({ children }: { children: ReactNode }) {
  return (
    <div className="group/avatar relative isolate inline-flex">
      <span
        aria-hidden="true"
        className="team-avatar-round pointer-events-none absolute inset-[-10px] bg-cyan-500/25 blur-xl transition-opacity duration-300 group-hover/avatar:opacity-95"
      />
      <span
        aria-hidden="true"
        className="team-avatar-round pointer-events-none absolute inset-[-3px] bg-cyan-400/45 blur-md transition-opacity duration-300 group-hover/avatar:opacity-100"
      />
      <span
        aria-hidden="true"
        className="team-avatar-round pointer-events-none absolute inset-0 ring-1 ring-cyan-300/50"
      />
      <span className="team-avatar-round relative z-10 inline-flex overflow-hidden">
        {children}
      </span>
    </div>
  )
}
