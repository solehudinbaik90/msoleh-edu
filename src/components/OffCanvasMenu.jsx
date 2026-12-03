import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { OFFCANVAS_MENU } from '../data/site';
import { useSite } from '../context/SiteContext';
import Icon from './Icon';

export default function OffCanvasMenu() {
  const { offcanvasOpen, closeOffcanvas } = useSite();
  const { pathname } = useLocation();

  // class pada <body> sama seperti plugin offside GeneratePress
  useEffect(() => {
    const cls = ['offside-js--init', 'offside-js--interact', 'offside-js--is-left'];
    const open = ['offside-js--is-open', 'slide-opened'];
    document.body.classList.add(...cls);
    document.body.classList.toggle(open[0], offcanvasOpen);
    document.body.classList.toggle(open[1], offcanvasOpen);
  }, [offcanvasOpen]);

  return (
    <>
      <nav id="generate-slideout-menu" className={`main-navigation slideout-navigation offside offside--left${offcanvasOpen ? ' is-open' : ''}`}
           aria-hidden={!offcanvasOpen}>
        <div className="inside-navigation grid-container grid-parent">
          <button className="slideout-exit has-svg-icon" onClick={closeOffcanvas}>
            <span className="gp-icon pro-close"><Icon name="close" /></span>
            <span className="screen-reader-text">Close</span>
          </button>
          <div className="main-nav">
            <ul id="menu-off-canvas-nav" className="slideout-menu">
              {OFFCANVAS_MENU.map((m, i) =>
                m.heading ? (
                  <li key={i} className="spacer menu-item"><a>{m.heading}</a></li>
                ) : (
                  <li key={m.to} className={`menu-item${m.icon ? ' has-icon' : ''}${pathname === m.to ? ' current-menu-item' : ''}`}>
                    <Link to={m.to}>
                      {m.label}
                      <div className="menu-item-description"> </div>
                      {m.icon && <div className="menu-image-wrap"><img src={m.icon} className="menu-item-image" alt="" /></div>}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </nav>
      <div className="slideout-overlay" onClick={closeOffcanvas} />
    </>
  );
}
