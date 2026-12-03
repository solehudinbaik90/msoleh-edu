import { useEffect } from 'react';

const BASE =
  'wp-custom-logo wp-embed-responsive wp-theme-generatepress wp-child-theme-mobischool post-image-aligned-center slideout-enabled slideout-both sticky-menu-fade separate-containers header-aligned-left dropdown-hover no-sidebar nav-below-header';

// Menyamakan class <body> dengan template WordPress asli (CSS tema bergantung padanya)
export default function useBodyClass(extra = '') {
  useEffect(() => {
    document.body.className = `${BASE} ${extra}`.trim();
  }, [extra]);
}
