export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="tech-list" aria-label="Technologies used">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}
