import { Section } from './Section'

export function AboutMe() {
  return (
    <Section id="about" title="About me">
      <div className="prose">
        <p>
          I started out studying IT, then took a different path and earned a degree
          in Tourism at the University of Málaga. When I came back to programming,
          I realised how much I’d missed working through a problem and turning the
          answer into something people could use.
        </p>
        <p>
          I learn quickly when I can try things for myself. At Educa360, that
          often means following a request from an API endpoint down to the
          database to understand why it behaves the way it does.
        </p>
      </div>
      <figure className="kaiser-note">
        <img
          src="/images/kaiser.webp"
          width="113"
          height="150"
          loading="lazy"
          decoding="async"
          alt="Kaiser, my black and white dog"
        />
        <figcaption><strong>Meet Kaiser.</strong> My companion away from the keyboard.</figcaption>
      </figure>
    </Section>
  )
}
