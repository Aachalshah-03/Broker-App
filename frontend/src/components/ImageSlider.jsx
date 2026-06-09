import { useEffect, useState } from 'react';
import { API_URL } from '../api/flatApi';

function ImageSlider({ images = [], title }) {
  const [active, setActive] = useState(0);
  const currentImage = images[active];

  useEffect(() => {
    if (images.length < 2) return undefined;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % images.length);
    }, 2500);

    return () => clearInterval(timer);
  }, [images.length]);

  if (!currentImage) {
    return (
      <div className="empty-image">
        <span>No image</span>
      </div>
    );
  }

  return (
    <div className="slider">
      <img src={`${API_URL}${currentImage}`} alt={title} />
      {images.length > 1 && (
        <>
          <button className="slide-btn prev" type="button" onClick={() => setActive((active - 1 + images.length) % images.length)}>
            &lt;
          </button>
          <button className="slide-btn next" type="button" onClick={() => setActive((active + 1) % images.length)}>
            &gt;
          </button>
          <div className="dots">
            {images.map((image, index) => (
              <button
                aria-label={`Show image ${index + 1}`}
                className={index === active ? 'dot active' : 'dot'}
                key={image}
                onClick={() => setActive(index)}
                type="button"
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ImageSlider;
