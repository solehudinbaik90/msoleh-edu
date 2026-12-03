import { Link } from 'react-router-dom';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function NotFound() {
  useBodyClass('error404');
  useDocumentTitle('Halaman tidak ditemukan');
  return (
    <div className="not-found" style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h1 style={{ fontSize: 64, margin: 0 }}>404</h1>
      <p>Halaman yang Anda cari tidak ditemukan.</p>
      <Link className="button" to="/">Kembali ke Beranda</Link>
    </div>
  );
}
