import { useParams } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getGuru, getGuruList } from '../services/api';
import HtmlContent from '../components/HtmlContent';
import { GuruRelated } from '../components/GuruCard';
import Icon from '../components/Icon';
import NotFound from './NotFound';

const HEADER_IMAGE = '/uploads/2026/06/sam8.webp';

export default function GuruDetail() {
  const { slug } = useParams();
  const { data: g, loading } = useAsync(() => getGuru(slug), [slug]);
  const { data: all } = useAsync(getGuruList);
  useBodyClass('wp-singular guru-template-default single single-guru post-image-above-header featured-image-active full-width-content');
  useDocumentTitle(g?.name);
  if (loading) return null;
  if (!g) return <NotFound />;

  return (
    <article id={`guru-${g.slug}`} className="dynamic-content-template guru type-guru status-publish has-post-thumbnail hentry">
      <div className="gb-element-23d7aa24" style={{ '--inline-bg-image': `url(${HEADER_IMAGE})` }} />
      <div className="gb-element-c2f7ad64 gb_wrapper">
        <div className="gb-element-c5c345a5">
          <div className="gb-element-28c4accf">
            <img className="gb-media-e3d24860" src={g.image} alt={g.name} />
            <span className="gb-shape gb-shape-10ebb4ec"><Icon name="verified" /></span>
          </div>
          <div className="gb-element-d300742f">
            <h1 className="gb-headline gb-headline-0d922bc7 gb-headline-text">{g.name}</h1>
            <p className="gb-headline gb-headline-3cc1e041 gb-headline-text">{g.role}</p>
          </div>
        </div>
        <HtmlContent className="dynamic-entry-content" html={g.content} />
        <div className="gb-element-91376ea5">
          <div className="module-title gb-element-b4ff1557 module_title"><h2 className="gb-text gb-text-4198a380">Guru Lainnya</h2></div>
          <div className="exclude-current">
            <div className="gb-looper-227a09a9">{all?.filter((x) => x.slug !== g.slug).map((x) => <GuruRelated key={x.slug} guru={x} />)}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
