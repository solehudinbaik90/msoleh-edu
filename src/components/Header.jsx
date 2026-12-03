import { Link } from 'react-router-dom';
import { SITE } from '../data/site';
import { useSite } from '../context/SiteContext';
import Icon from './Icon';

export default function Header() {
  const { openOffcanvas } = useSite();
  return (
    <header className="site-header" id="masthead" aria-label="Site">
      <div className="inside-header grid-container">
        <div className="site-logo">
          <Link to="/" rel="home">
            <img className="header-image is-logo-image" alt={SITE.name} src={SITE.logo} width="800" height="206" />
          </Link>
        </div>
        <div className="gb-element-5ab3f513">
          <a className="gb-text-baa18f4d slideout-toggle" role="button" tabIndex={0} aria-label="Menu" onClick={openOffcanvas}
             onKeyDown={(e) => e.key === 'Enter' && openOffcanvas()}>
            <span className="gb-shape"><Icon name="menuToggle" /></span>
          </a>
          <div className="gb-element-836f4946">
            <Link className="gb-text-9b9061d8" id="open-right-off-canvas" aria-label="notif-icon" to="/category/pengumuman">
              <span className="gb-shape"><Icon name="bell" /></span>
            </Link>
            <div className="gb-element-ef4ba480">
              <div className="gb-element-b89c4b9c notif_badge" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
