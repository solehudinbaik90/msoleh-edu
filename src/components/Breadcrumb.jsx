import { Link } from 'react-router-dom';

export default function Breadcrumb({ items }) {
  return (
    <div className="gb-container gb-container-6512a804 breadcrumb" id="breadcrumb">
      <div className="yoast-breadcrumbs">
        <span>
          {items.map((it, i) => (
            <span key={i}>
              {i > 0 && ' » '}
              {it.to ? <span><Link to={it.to}>{it.label}</Link></span> : <span className="breadcrumb_last" aria-current="page">{it.label}</span>}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
