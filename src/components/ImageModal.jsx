export default function ImageModal({ image, onClose }) {
  if (!image) {
    return null
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      id="image-popup"
      className="popup"
      style={{ display: 'flex' }}
      onClick={handleBackdropClick}
    >
      <span className="close-btn" onClick={onClose}>
        &times;
      </span>
      <img id="zoomed-img" src={image.src} alt={image.alt} />
    </div>
  )
}