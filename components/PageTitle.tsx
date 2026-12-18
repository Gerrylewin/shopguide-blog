import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="font-heading text-3xl leading-9 font-extrabold tracking-tight text-[var(--sg-fg)] sm:text-4xl sm:leading-10 md:text-5xl md:leading-[1.1]">
      {children}
    </h1>
  )
}
