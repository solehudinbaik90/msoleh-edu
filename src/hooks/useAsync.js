import { useEffect, useState } from 'react';

// Memuat data dari services; `fn` dijalankan ulang ketika `deps` berubah.
export default function useAsync(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true });
  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true }));
    fn().then((data) => alive && setState({ data, loading: false }));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
