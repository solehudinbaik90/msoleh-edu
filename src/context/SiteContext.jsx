import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../data/site';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [promoVisible, setPromoVisible] = useState(SITE.showPromoBar);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null); // { images: [], index }
  const { pathname } = useLocation();

  // tutup off-canvas ketika pindah halaman
  useEffect(() => setOffcanvasOpen(false), [pathname]);

  // kunci scroll saat off-canvas / lightbox terbuka + ESC
  useEffect(() => {
    document.body.style.overflow = offcanvasOpen || lightbox ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOffcanvasOpen(false);
        setLightbox(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [offcanvasOpen, lightbox]);

  const value = useMemo(
    () => ({
      promoVisible,
      hidePromo: () => setPromoVisible(false),
      offcanvasOpen,
      openOffcanvas: () => setOffcanvasOpen(true),
      closeOffcanvas: () => setOffcanvasOpen(false),
      lightbox,
      openLightbox: (images, index = 0) => setLightbox({ images, index }),
      closeLightbox: () => setLightbox(null),
      setLightboxIndex: (index) => setLightbox((l) => (l ? { ...l, index } : l)),
    }),
    [promoVisible, offcanvasOpen, lightbox]
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
