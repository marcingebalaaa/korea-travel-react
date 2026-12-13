export default function FactsSection({ facts }) {
  return (
    <section id="facts" className="section-padding bg-light">
      <h2>Czy wiesz, że...?</h2>
      <ul className="facts-list">
        {facts.map((fact) => (
          <li key={fact.id}>
            <strong>{fact.lead}</strong> {fact.text}
          </li>
        ))}
      </ul>
    </section>
  )
}