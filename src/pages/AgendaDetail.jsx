import { useParams } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import usePageHeader from '../hooks/usePageHeader';
import { getAgenda, getAgendaList } from '../services/api';
import HtmlContent from '../components/HtmlContent';
import ShareButtons from '../components/ShareButtons';
import { AgendaRelated } from '../components/AgendaCard';
import Icon from '../components/Icon';
import NotFound from './NotFound';

// Struktur sama dengan template single-agenda tema asli:
// kiri (65%) = gambar, meta, isi, share | kanan (35%, sticky) = Agenda Lainnya
export default function AgendaDetail() {
  const { slug } = useParams();
  const { data: a, loading } = useAsync(() => getAgenda(slug), [slug]);
  const { data: all } = useAsync(getAgendaList);
  useBodyClass('wp-singular agenda-template-default single single-agenda post-image-above-header featured-image-active');
  useDocumentTitle(a?.title);
  usePageHeader(a?.title);
  if (loading) return null;
  if (!a) return <NotFound />;

  return (
    <article id={`agenda-${a.slug}`} className="dynamic-content-template agenda type-agenda status-publish has-post-thumbnail hentry">
      <div className="gb-element-d0d30611 gb_wrapper">
        <div className="gb-element-030513dc">
          {a.image && (
            <figure className="gb-element-a4a16c1a">
              <img className="gb-media-d3775fc7" alt={a.title} src={a.image} />
            </figure>
          )}
          <div className="gb-element-75840325">
            <p className="gb-text-7a944900"><span className="gb-shape"><Icon name="calendar" /></span><span className="gb-text">{a.dateLong}</span></p>
            <p className="gb-text-df43e613"><span className="gb-shape"><Icon name="clock" /></span><span className="gb-text">{a.time}</span></p>
            <p className="gb-text-14165d5f"><span className="gb-shape"><Icon name="pin" /></span><span className="gb-text">{a.place}</span></p>
          </div>
          <HtmlContent className="dynamic-entry-content" html={a.content} />
          <div><ShareButtons title={a.title} path={`/agenda/${a.slug}`} /></div>
        </div>

        <div className="gb-element-db4ccbfb">
          <div className="gb-element-0852c301">
            <div>
              <div className="module-title gb-element-b4ff1557 module_title"><h2 className="gb-text gb-text-4198a380">Agenda Lainnya</h2></div>
              <div className="show-future exclude-current">
                <div className="gb-looper-227a09a9">
                  {all?.filter((x) => x.slug !== a.slug).map((x) => <AgendaRelated key={x.slug} item={x} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
