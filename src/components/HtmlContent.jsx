import { useNavigate } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

// Merender konten HTML (CMS) dengan: link internal -> React Router, gambar galeri -> Lightbox
export default function HtmlContent({ html, className = '', as: Tag = 'div' }) {
  const navigate = useNavigate();
  const { openLightbox } = useSite();

  const onClick = (e) => {
    const a = e.target.closest('a');
    if (a) {
      const href = a.getAttribute('href');
      const isFileDownload =
        a.hasAttribute('download') ||
        (href && /\.(pdf|docx?|xlsx?|pptx?|zip|rar|csv|txt)$/i.test(href.split('?')[0]));
      if (href && href.startsWith('/') && !a.target) {
        e.preventDefault();
        navigate(href);
        return;
      }
    }
    const fig = e.target.closest('figure.wp-block-image');
    if (fig && fig.closest('.wp-block-gallery')) {
      const gallery = fig.closest('.wp-block-gallery');
      const imgs = [...gallery.querySelectorAll('figure.wp-block-image img')];
      const idx = imgs.indexOf(fig.querySelector('img'));
      openLightbox(imgs.map((i) => i.currentSrc || i.src), Math.max(idx, 0));
    }
  };

  // tombol "Lihat Foto" membuka galeri milik container-nya
  const onGalleryLink = (e) => {
    const link = e.target.closest('a.gb-text-6392f94a, a[class*="gb-text"]:not([href])');
    if (!link) return;
    const box = link.parentElement?.querySelector('.wp-block-gallery');
    if (box) {
      const imgs = [...box.querySelectorAll('img')].map((i) => i.currentSrc || i.src);
      if (imgs.length) openLightbox(imgs, 0);
    }
  };

  return <Tag className={className} onClick={(e) => { onClick(e); onGalleryLink(e); }} dangerouslySetInnerHTML={{ __html: html }} />;
}
