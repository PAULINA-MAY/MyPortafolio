import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal.ts'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, children, className = '' }: SectionProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.08)

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={`${id}-title`}
      className={`reveal ${visible ? 'is-visible' : ''} px-4 py-20 sm:px-6 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <h2 id={`${id}-title`} className="mb-3 text-3xl font-bold text-navy sm:text-4xl">
          {title}
        </h2>
        <div className="mb-10 h-1 w-16 rounded-full bg-coral" aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}
