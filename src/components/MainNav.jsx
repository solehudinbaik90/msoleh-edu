import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MAIN_MENU } from '../data/site';
import { useSite } from '../context/SiteContext';
import Icon from './Icon';

const isActive = (to, pathname) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/'));

export default function MainNav() {
  const { pathname } = useLocation();
  const { openOffcanvas } = useSite();
  const ref = useRef(null);

  // Di mobile, geser menu horizontal agar item aktif terlihat
  useEffect(() => {
    if (window.innerWidth < 768) {
      ref.current?.querySelector('li.current-menu-item')?.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' });
    }
  }, [pathname]);

  return (
    <nav className="main-navigation nav-align-center has-menu-bar-items sub-menu-right" id="site-navigation" aria-label="Primary">
      <div className="inside-navigation grid-container">
        <div id="primary-menu" className="main-nav" ref={ref}>
          <ul id="menu-horizontal-nav" className="menu sf-menu">
            {MAIN_MENU.map((m) => {
              const active = isActive(m.to, pathname);
              return (
                <li key={m.to} className={`menu-item${active ? ' current-menu-item current_page_item' : ''}`}>
                  <Link to={m.to} aria-current={active ? 'page' : undefined}>
                    {m.label}
                    <div className="menu-item-description"> </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="menu-bar-items">
          <span className="menu-bar-item slideout-toggle hide-on-mobile has-svg-icon">
            <a role="button" aria-label="Open Off-Canvas Panel" onClick={openOffcanvas}>
              <span className="gp-icon pro-menu-bars"><Icon name="menuBars" /></span>
            </a>
          </span>
        </div>
      </div>
    </nav>
  );
}
