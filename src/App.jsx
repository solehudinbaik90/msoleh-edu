import { Route, Routes } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import Archive from './pages/Archive';
import SinglePost from './pages/SinglePost';
import GuruList from './pages/GuruList';
import GuruDetail from './pages/GuruDetail';
import AgendaList from './pages/AgendaList';
import AgendaDetail from './pages/AgendaDetail';
import StaticPage from './pages/StaticPage';
import NotFound from './pages/NotFound';
import './App.css';

const STATIC = ['profil', 'fasilitas', 'gallery', 'kontak', 'pariwisata-dan-kuliner', 'bisnis-dan-manajemen', 'rekayasa-perangkat-lunak', 'download-kurikulum', 'download-regulasi-ktsp'];

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />

        {STATIC.map((k) => <Route key={k} path={k} element={<StaticPage pageKey={k} />} />)}
        <Route path="gallery/2" element={<StaticPage pageKey="gallery-2" />} />

        <Route path="guru" element={<GuruList />} />
        <Route path="guru/:slug" element={<GuruDetail />} />

        <Route path="agenda" element={<AgendaList />} />
        <Route path="agenda/:slug" element={<AgendaDetail />} />

        <Route path="artikel" element={<Archive type="blog" />} />
        <Route path="artikel/page/:page" element={<Archive type="blog" />} />
        <Route path="category/:slug" element={<Archive type="category" />} />
        <Route path="category/:slug/page/:page" element={<Archive type="category" />} />
        <Route path="tag/:slug" element={<Archive type="tag" />} />
        <Route path="tag/:slug/page/:page" element={<Archive type="tag" />} />

        {/* detail artikel: /<slug> (permalink seperti WordPress) */}
        <Route path=":slug" element={<SinglePost />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
