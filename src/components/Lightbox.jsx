import { useSite } from '../context/SiteContext';

// Lightbox galeri (pengganti WP Interactivity API)
export default function Lightbox() {
  const { lightbox, closeLightbox, setLightboxIndex } = useSite();
  if (!lightbox) return null;
  const { images, index } = lightbox;
  const go = (d) => setLightboxIndex((index + d + images.length) % images.length);
  return (
    <div className="rl-lightbox" role="dialog" aria-modal="true" onClick={closeLightbox}>
      <button className="rl-close" aria-label="Tutup" onClick={closeLightbox}>×</button>
      {images.length > 1 && <button className="rl-nav rl-prev" aria-label="Sebelumnya" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>}
      <img src={images[index]} alt="" onClick={(e) => e.stopPropagation()} />
      {images.length > 1 && <button className="rl-nav rl-next" aria-label="Berikutnya" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>}
    </div>
  );
}
