import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal.ts'
import { FuturisticBackground } from './FuturisticBackground.tsx'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
  /** Alterna la composición del fondo (degradado y orbes) entre secciones consecutivas. */
  flip?: boolean
}

export function Section({ id, title, children, flip = false }: SectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08)
  const gradient = flip
    ? 'from-tertiary via-quaternary to-quinary'
    : 'from-primary via-secondary to-tertiary'

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} px-4 py-20 text-white sm:px-6`}
    >
      <FuturisticBackground flip={flip} />
      {/* Solo el contenido se anima: el fondo siempre está pintado, sin destellos al hacer scroll */}
      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} relative mx-auto max-w-6xl`}>
        <h2 id={`${id}-title`} className="mb-3 text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h2>
        <div className="mb-10 h-1 w-16 rounded-full bg-accent-light" aria-hidden="true" />
        {children}
      </div>
    </section>
  )
}
