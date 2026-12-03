import { ArrowUpRight } from 'lucide-react'
import { Section } from './Section'
import { TechList } from './TechList'

const livePortfolio = new URL('https://fedeaguado.vercel.app/')
const originalScreenshot = '/images/developer-deck.webp'

const projects = [
  {
    name: 'Aula Circular',
    category: 'Team project · Educa360',
    description: 'A collaborative web app that lets educators lend and exchange teaching materials.',
    contribution: 'I wrote the API endpoints and PostgreSQL logic for reservations, handovers and incident reports. I used integration tests to check cancellation rules and transaction rollbacks.',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'Integration testing'],
    image: {
      src: '/images/aula-workflow.svg',
      alt: 'Loan workflow diagram: a reservation leads to a handover or a cancellation.',
      width: 480,
      height: 290,
    },
    links: [],
  },
  {
    name: 'Developer Deck',
    category: 'Personal project',
    description: 'My original portfolio, inspired by collectible card games. Each of its five illustrated cards opened a different part of my profile.',
    contribution: 'I built a responsive card layout in React and TypeScript and used Motion to animate card selection and the transitions into each detail panel.',
    technologies: ['React', 'TypeScript', 'Vite', 'CSS', 'Motion'],
    image: {
      src: originalScreenshot,
      alt: 'The original Developer Deck interface, with five illustrated cards spread across a tavern table.',
      width: 960,
      height: 579,
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/FedeAguado/developer-deck/tree/9e62332f329e15c0b6d50b5e2de8e352151c0636' },
      // When this redesign takes over the live domain, link to the original interface instead of back to this page.
      window.location.origin === livePortfolio.origin
        ? { label: 'Original screenshot', href: originalScreenshot }
        : { label: 'Live demo', href: livePortfolio.href },
    ],
  },
]

export function Projects() {
  return (
    <Section id="projects" title="Projects" wide>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project" key={project.name}>
            <img className="project-image" {...project.image} loading="lazy" decoding="async" />
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <h4>My contribution</h4>
              <p>{project.contribution}</p>
              <TechList items={project.technologies} />
              {project.links.length > 0 && (
                <div className="project-links">
                  {project.links.map(({ label, href }) => (
                    <a className="text-link" key={label} href={href} aria-label={`${project.name}: ${label}`}>
                      {label} <ArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
