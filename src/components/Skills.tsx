import { BookOpen, Braces, CodeXml, Database, Server, Wrench } from 'lucide-react'
import { Section } from './Section'

const groups = [
  { title: 'Frontend', icon: CodeXml, skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'] },
  { title: 'Backend', icon: Server, skills: ['Node.js', 'Express', 'REST APIs'] },
  { title: 'Databases', icon: Database, skills: ['PostgreSQL', 'SQL'] },
  { title: 'Other languages', icon: Braces, skills: ['Java', 'PHP'] },
  { title: 'Tools', icon: Wrench, skills: ['Git', 'GitHub', 'Docker', 'npm', 'VS Code'] },
  { title: 'Currently learning', icon: BookOpen, skills: ['Python'] },
]

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="skill-groups">
        {groups.map(({ title, icon: Icon, skills }) => (
          <div className="skill-row" key={title}>
            <dt><Icon aria-hidden="true" /> {title}</dt>
            <dd>{skills.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
