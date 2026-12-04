import { ArrowUpRight } from 'lucide-react'
import { AulaCircular } from './AulaCircular'
import { Section } from './Section'
import { TechList } from './TechList'

export function Projects() {
  return (
    <Section id="projects" title="Projects" wide>
      <div className="project-grid">
        <AulaCircular />
        <article className="project" aria-labelledby="deck-title">
          <img
            className="project-image"
            src="/images/developer-deck.webp"
            alt="The original Developer Deck interface, with five illustrated cards on a tavern table."
            width="960" height="579" loading="lazy" decoding="async"
          />
          <div className="project-copy">
            <p className="eyebrow">Personal project · Original design</p>
            <h3 id="deck-title">Developer Deck — Interactive Card Portfolio</h3>
            <p>
              My first approach to a personal portfolio grew out of my love of collectible
              card games. I turned the navigation into a hand of five illustrated cards,
              each revealing a different part of my work or background.
            </p>
            <h4>My contribution</h4>
            <p>
              I built the responsive layout in React and TypeScript, styled the cards
              with CSS and used Motion to animate card selection and transitions into
              the detail panels.
            </p>
            <TechList items={['React', 'TypeScript', 'Vite', 'CSS', 'Motion']} />
            <div className="project-links">
              <a className="button button-secondary" href="https://developer-deck-demo.vercel.app/">
                Live Demo <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="button button-secondary" href="https://github.com/FedeAguado/federico-aguado-portfolio/tree/developer-deck-original">
                View Code <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </Section>
  )
}
