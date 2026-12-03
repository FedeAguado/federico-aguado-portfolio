import { Section } from './Section'
import { TechList } from './TechList'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="timeline">
        <article className="position">
          <p className="dateline"><time dateTime="2026-09">Sep 2026</time> – Present · Remote</p>
          <h3>Junior Full Stack Developer Intern</h3>
          <p className="company">Educa360</p>
          <p>I work on Aula Circular, a platform for lending and exchanging educational resources.</p>
          <ul className="contributions">
            <li>Built REST endpoints in Node.js and Express and wrote PostgreSQL logic for reservations, handovers and cancellations.</li>
            <li>Added incident reporting so affected resources could be retired and their reservation records updated.</li>
            <li>Used integration tests to check cancellation rules and verify that failed transactions rolled back the database changes.</li>
          </ul>
          <TechList items={['Node.js', 'Express', 'PostgreSQL', 'REST APIs']} />
        </article>
        <article className="position">
          <p className="dateline"><time dateTime="2025-05">May 2025</time> – <time dateTime="2025-09">Sep 2025</time></p>
          <h3>Contracting Department Intern</h3>
          <p className="company">World2Meet <span>· Iberostar Group</span></p>
          <p>I updated tourism product information in Juniper and reviewed hotel pricing, contracts and availability.</p>
          <TechList items={['Juniper']} />
        </article>
      </div>
    </Section>
  )
}
