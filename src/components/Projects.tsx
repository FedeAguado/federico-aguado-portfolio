import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { TechList } from './TechList'

export function Projects() {
  return (
    <Section id="projects" title="Projects" wide>
      <div className="project-grid">
        <article className="project" aria-labelledby="aula-title">
          <img
            className="project-image"
            src="/images/aula-workflow.svg"
            alt="Loan workflow: a reservation leads to a handover or a cancellation."
            width="480" height="290" loading="lazy" decoding="async"
          />
          <div className="project-copy">
            <p className="eyebrow">Team project · Educa360</p>
            <h3 id="aula-title">Aula Circular</h3>
            <h4>Project Overview</h4>
            <p>
              Teaching materials that sit unused in one classroom can be useful in another.
              Aula Circular gives students and teachers a shared catalogue where they can
              find resources, arrange loans or exchanges, and access academic documents.
            </p>
            <h4>My Role &amp; Contributions</h4>
            <ul className="contributions">
              <li>I built REST endpoints in Node.js and Express and wrote PostgreSQL logic for reservations, handovers and cancellations.</li>
              <li>I added backend support for reporting incidents and withdrawing affected resources, keeping the related reservation records in sync.</li>
              <li>I used integration tests to verify cancellation rules and check that failed transactions left no partial updates. I shared these changes with the team through Git and GitHub.</li>
            </ul>
            <h4>Tech Stack</h4>
            <dl className="project-stack">
              <div><dt>My backend work:</dt> <dd>Node.js, Express, REST APIs and PostgreSQL (SQL).</dd></div>
              <div><dt>Platform frontend:</dt> <dd>HTML, CSS and JavaScript.</dd></div>
            </dl>
            <h4>Key Features</h4>
            <ul className="contributions">
              <li>Browse physical materials, digital resources and external links, and check which copies are available.</li>
              <li>Reserve an item, record its handover or cancel the exchange.</li>
              <li>Students can read current, authorised documents. Teachers can publish new versions and archive older ones.</li>
            </ul>
            <div className="project-links">
              <a className="text-link" href="https://github.com/danielgomezdefigueroa-code/Aula-Circular">
                Team Repository <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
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
              <a className="button button-secondary" href="https://github.com/FedeAguado/developer-deck/tree/developer-deck-original">
                View Code <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </Section>
  )
}
