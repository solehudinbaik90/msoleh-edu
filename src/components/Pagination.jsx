import { Link } from 'react-router-dom';
import Icon from './Icon';

// Navigasi halaman + tombol "Load More" (infinite scroll)
export function Pagination({ base, page, totalPages }) {
  if (totalPages <= 1) return null;
  const to = (n) => (n === 1 ? base : `${base}/page/${n}`);
  return (
    <nav id="nav-below" className="paging-navigation" aria-label="Archive Page">
      <div className="nav-previous">
        <span className="gp-icon icon-arrow"><Icon name="prevArrow" /></span>
        <span className="prev" title="Previous">{page < totalPages ? <Link to={to(page + 1)}>Older posts</Link> : <span>Older posts</span>}</span>
      </div>
      <div className="nav-links">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
          n === page ? (
            <span key={n} aria-current="page" className="page-numbers current"><span className="screen-reader-text">Page</span>{n}</span>
          ) : (
            <Link key={n} className="page-numbers" to={to(n)}><span className="screen-reader-text">Page</span>{n}</Link>
          )
        )}
        {page < totalPages && <Link className="next page-numbers" to={to(page + 1)}>Next <span aria-hidden="true">→</span></Link>}
      </div>
    </nav>
  );
}

export function LoadMore({ onClick, loading, hasMore, sentinelRef }) {
  if (!hasMore) return null;
  return (
    <div className="masonry-load-more load-more has-svg-icon" ref={sentinelRef}>
      <a className="button" href="#more" onClick={(e) => { e.preventDefault(); onClick(); }}>
        <span className="gp-icon spinner"><Icon name="spinner" /></span>
        {loading ? 'Loading ...' : 'Load More Post ...'}
      </a>
    </div>
  );
}
