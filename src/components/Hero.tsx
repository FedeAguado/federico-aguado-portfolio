import { ArrowDownRight, ArrowRight, ArrowUpRight, Download, Globe2, MapPin } from 'lucide-react'
import { contact } from '../data/portfolio'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="portfolio-title">
      <div className="hero-spread">
        <div className="hero-heading">
          <p className="availability"><span aria-hidden="true" />Open to work</p>
          <h1 id="portfolio-title">Federico <em>Aguado</em></h1>
        </div>
        <div className="hero-summary">
          <p className="role">Junior Software Developer</p>
          <p className="intro">
            At Educa360 I build and test REST APIs with Node.js and PostgreSQL.
            I also work with React and am looking for my first full-time
            developer role on an international team.
          </p>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects <ArrowDownRight aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={contact.cv} download>
            <Download aria-hidden="true" /> Download CV
          </a>
          <a className="text-link" href="#contact">
            Contact Me <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <figure className="portrait">
          <div className="portrait-mount">
            <img
              src="/images/federico-aguado.webp"
              width="400"
              height="400"
              fetchPriority="high"
              alt="Federico Aguado"
            />
          </div>
          <figcaption><span>Fig. 01</span> Profile portrait</figcaption>
        </figure>
      </div>
      <div className="hero-details">
        <span><MapPin aria-hidden="true" /> Málaga, Spain</span>
        <span><Globe2 aria-hidden="true" /> Open to relocation</span>
        <a className="text-link" href={contact.github}>
          GitHub <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
