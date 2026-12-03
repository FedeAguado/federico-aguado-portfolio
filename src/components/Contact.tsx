import { ArrowUpRight, Download } from 'lucide-react'
import { contact } from '../data/portfolio'
import { Section } from './Section'

export function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <p className="contact-intro">
        If your team is looking for a junior developer, I’d love to hear about
        the role. I’m based in Málaga and open to relocating. I speak Spanish
        natively and English at C1 level.
      </p>
      <a className="email-link" href={`mailto:${contact.email}`}>
        {contact.email} <ArrowUpRight aria-hidden="true" />
      </a>
      <div className="contact-links">
        <a className="text-link" href={contact.github}>GitHub <ArrowUpRight aria-hidden="true" /></a>
        <a className="text-link" href={contact.cv} download>Download CV <Download aria-hidden="true" /></a>
      </div>
    </Section>
  )
}
