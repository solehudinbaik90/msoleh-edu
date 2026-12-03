import icons from '../assets/icons';

// Render SVG inline dari ikon tema asli
export default function Icon({ name, className = '' }) {
  return <span className={className} style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: icons[name] || '' }} />;
}
