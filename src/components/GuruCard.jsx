import { Link } from 'react-router-dom';

// Kartu guru (beranda & daftar guru)
export default function GuruCard({ guru }) {
  return (
    <div className="gb-loop-item gb-loop-item-ebb20a69 guru has-thumbnail">
      <Link to={`/guru/${guru.slug}`}><img className="gb-media-81a305cb" src={guru.thumb} alt="guru-thumb" title="services" loading="lazy" /></Link>
      <div className="gb-element-92249c49">
        <h3 className="gb-text gb-text-0d29aa2f"><Link to={`/guru/${guru.slug}`}>{guru.name}</Link></h3>
        <p className="gb-text gb-text-454909e3">{guru.role}</p>
      </div>
    </div>
  );
}

// Versi "Guru Lainnya" pada halaman detail
export function GuruRelated({ guru }) {
  return (
    <div className="gb-loop-item gb-loop-item-e835d28f guru has-thumbnail">
      <div><Link to={`/guru/${guru.slug}`}><img className="gb-media-81a305cb" src={guru.thumb} alt="" title="services" loading="lazy" /></Link></div>
      <div className="gb-element-4f48aed8">
        <h3 className="gb-text gb-text-1cb82b91"><Link to={`/guru/${guru.slug}`}>{guru.name}</Link></h3>
        <p className="gb-text gb-text-7a944900">{guru.role}</p>
      </div>
    </div>
  );
}
