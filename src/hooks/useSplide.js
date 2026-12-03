import { useEffect, useRef } from 'react';
import Splide from '@splidejs/splide';

// Menginisialisasi Splide pada elemen ref. `deps` memicu re-mount saat data berubah.
export default function useSplide(options, deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return undefined;
    const instance = new Splide(ref.current, options).mount();
    return () => instance.destroy(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}
