export default function CardSection({ id, title, items, bgLight = false }) {
  return (
    <section id={id} className={`section-padding ${bgLight ? 'bg-light' : ''}`.trim()}>
      <h2>{title}</h2>
      <div className="grid-container">
        {items.map((item) => (
          <article key={item.id} className="card">
            <img src={item.image} alt={item.alt} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}