export default function Gallery({ images }) {
  return (
    <section id="gallery" className="section-padding">
      <h2>Najpiękniejsze widoki</h2>
      <p>Kliknij zdjęcie, aby je powiększyć.</p>
      <div className="gallery-grid">
        {images.map((img) => (
          <img key={img.id} src={img.src} alt={img.alt} className="gallery-img" />
        ))}
      </div>
    </section>
  )
}