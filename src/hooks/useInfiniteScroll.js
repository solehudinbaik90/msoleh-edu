import { useEffect, useRef } from 'react';

// Memanggil `onLoad` ketika elemen sentinel terlihat (infinite scroll)
export default function useInfiniteScroll(onLoad, enabled = true) {
  const ref = useRef(null);
  useEffect(() => {
    if (!enabled || !ref.current) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries[0].isIntersecting && onLoad(),
      { rootMargin: '200px' }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [onLoad, enabled]);
  return ref;
}
