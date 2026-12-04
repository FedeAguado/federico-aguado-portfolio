import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { sections } from '../data/portfolio'

export function Header() {
  const header = useRef<HTMLElement>(null)
  const [active, setActive] = useState('')

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'))
    let frame = 0

    function updateLocation() {
      frame = 0
      const headerBottom = Math.max(0, header.current?.getBoundingClientRect().bottom ?? 0)
      const readingLine = headerBottom + window.innerHeight * 0.18
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      let current = targets.findLast((section) => section.getBoundingClientRect().top <= readingLine)
      if (atEnd) {
        // On tall screens the last two anchors can share the same scroll position.
        const target = document.querySelector<HTMLElement>('main > section:target')
        current = target && target.getBoundingClientRect().top >= headerBottom - 1
          ? target
          : targets.at(-1)
      }
      setActive(current?.id ?? '')
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateLocation)
    }

    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="masthead" ref={header}>
      <div className="container masthead-inner">
        <a className="brand" href="#top" aria-label="Federico Aguado — back to top">
          <img src="/favicon.svg" width="34" height="34" alt="" />
          <span>Federico Aguado</span>
        </a>
        <nav className="site-nav" aria-label="Portfolio sections">
          {Object.entries(sections).map(([id, section]) => (
            <a
              key={id}
              href={`#${id}`}
              className={id === 'contact' ? 'nav-contact' : undefined}
              aria-current={active === id ? 'location' : undefined}
            >
              {section.label}
              {id === 'contact' && <ArrowDownRight aria-hidden="true" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
