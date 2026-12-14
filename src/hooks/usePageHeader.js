import { useEffect } from 'react';
import { useSite } from '../context/SiteContext';

export default function usePageHeader(title, image) {
  const { setPageHeader } = useSite();
  useEffect(() => {
    if (!title) return undefined;
    setPageHeader({ title, image });
    return () => setPageHeader(null);
  }, [title, image, setPageHeader]);
}
