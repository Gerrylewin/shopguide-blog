import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="text-4xl leading-[1.08] font-extrabold text-balance text-[var(--sg-fg)] md:text-6xl md:leading-[1.05]">
      {children}
    </h1>
  )
}
