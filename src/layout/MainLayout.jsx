import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import PromoBar from '../components/PromoBar';
import Header from '../components/Header';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import OffCanvasMenu from '../components/OffCanvasMenu';
import Lightbox from '../components/Lightbox';
import PageHeader from '../components/PageHeader';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => window.scrollTo({ top: 0, behavior: 'instant' }), [pathname]);

  return (
    <>
      <PromoBar />
      <a className="screen-reader-text skip-link" href="#main" title="Skip to content">Skip to content</a>
      <Header />
      <MainNav />
      <PageHeader />
      <div className="site grid-container container hfeed" id="page">
        <div className="site-content" id="content">
          <div className="content-area" id="primary">
            <main className="site-main" id="main">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
      <Footer />
      <OffCanvasMenu />
      <Lightbox />
    </>
  );
}
