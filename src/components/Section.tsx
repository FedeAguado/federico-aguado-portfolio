import type { ReactNode } from 'react'
import { sections, type SectionId } from '../data/portfolio'

interface SectionProps {
  id: SectionId
  title: string
  wide?: boolean
  children: ReactNode
}

export function Section({ id, title, wide, children }: SectionProps) {
  const { number, caption } = sections[id]
  return (
    <section
      id={id}
      className={`section${wide ? ' section-wide' : ''}`}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
    >
      <header className="section-heading">
        <p className="eyebrow"><span aria-hidden="true">{number} / </span>{caption}</p>
        <h2 id={`${id}-title`}>{title}</h2>
      </header>
      <div className="section-body">{children}</div>
    </section>
  )
}
