import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const imageDirectory = '/images/aula-circular'
const screenshots = [
  {
    file: 'catalogue',
    label: 'Catalogue',
    alt: 'Resource cards for a calculator and two books, with the calculator’s individual copies expanded.',
    caption: 'Check availability across the catalogue or inspect individual copies.',
  },
  {
    file: 'documentation',
    label: 'Documents',
    alt: 'Published documents with version numbers and a PDF download button on each card.',
    caption: 'Download the current PDF for each published document.',
  },
  {
    file: 'account-validation',
    label: 'Validation',
    alt: 'A pending student account with a course selector and an approval button.',
    caption: 'Staff confirm a student’s course before activating the account.',
  },
  {
    file: 'version-history',
    label: 'Versions',
    alt: 'A course guide with its current and historical versions listed above the archive action.',
    caption: 'Review earlier document versions or archive a document.',
  },
  {
    file: 'resource-editor',
    label: 'Editor',
    alt: 'A resource form with fields for course, category, edition and the first physical copy.',
    caption: 'Create a resource record or select an existing one to edit.',
  },
  {
    file: 'mobile-listing',
    label: 'Mobile',
    alt: 'A student’s book listing below the search controls and compact mobile menu.',
    caption: 'Browse student listings in a single column on a phone.',
  },
]

function AulaGallery() {
  const [selected, setSelected] = useState(0)
  const screenshot = screenshots[selected]
  const source = `${imageDirectory}/${screenshot.file}.webp`

  return (
    <section className="aula-gallery" aria-labelledby="aula-gallery-title">
      <div className="aula-gallery-heading">
        <h4 id="aula-gallery-title">Gallery</h4>
        <a
          className="text-link"
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${screenshot.label} screenshot at full size (opens in a new tab)`}
        >
          Full size <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <figure id="aula-preview">
        <div className="aula-screen">
          <img src={source} alt={screenshot.alt} loading="lazy" decoding="async" />
        </div>
        <figcaption aria-live="polite" aria-atomic="true">
          <span className="eyebrow">{selected + 1} / {screenshots.length}</span>
          {screenshot.caption}
        </figcaption>
      </figure>
      <div className="aula-thumbnails" role="group" aria-label="Choose an Aula Circular screenshot">
        {screenshots.map((item, index) => (
          <button
            type="button"
            key={item.file}
            aria-pressed={index === selected}
            aria-controls="aula-preview"
            onClick={() => setSelected(index)}
          >
            <img
              src={`${imageDirectory}/${item.file}-thumb.webp`}
              alt="" width="224" height="140" loading="lazy" decoding="async"
            />
            {item.label}
          </button>
        ))}
      </div>
    </section>
  )
}

export function AulaCircular() {
  useEffect(() => {
    // On a direct visit, React may mount this project after the browser resolves the fragment.
    if (window.location.hash === '#aula-circular' && window.scrollY === 0) {
      document.getElementById('aula-circular')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return (
    <article id="aula-circular" className="project project-copy aula-project" aria-labelledby="aula-title">
      <header>
        <p className="eyebrow">Team project · Educa360</p>
        <h3 id="aula-title">Aula Circular</h3>
      </header>
      <div className="aula-layout">
        <AulaGallery />
        <div className="aula-details">
          <h4>Overview</h4>
          <p>
            Aula Circular is a web app for sharing teaching materials at a learning centre.
            Students can find books and equipment to borrow or exchange, while staff manage
            the collection, course documents and student accounts.
          </p>
          <h4>Key features</h4>
          <ul className="contributions">
            <li>Browse available copies on desktop or mobile. Staff can add resources, edit their details and track each copy.</li>
            <li>Students download current PDFs. Staff can publish new versions and archive outdated documents.</li>
            <li>Staff confirm each student’s course before approving their account.</li>
          </ul>
          <h4>My contribution</h4>
          <p>
            I built REST endpoints and PostgreSQL queries for reservations, handovers
            and cancellations. I kept reservation records in sync when staff withdrew a
            resource after an incident, and used integration tests to verify cancellation
            rules and transaction rollbacks.
          </p>
          <h4>Tech stack</h4>
          <dl className="project-stack">
            <div><dt>My backend work:</dt> <dd>Node.js, Express and PostgreSQL.</dd></div>
            <div><dt>Platform frontend:</dt> <dd>JavaScript, HTML and CSS.</dd></div>
            <div><dt>Team collaboration:</dt> <dd>Git and GitHub.</dd></div>
          </dl>
          <div className="project-links">
            <a className="text-link" href="https://github.com/danielgomezdefigueroa-code/Aula-Circular">
              Team Repository <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
