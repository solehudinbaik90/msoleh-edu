import { useParams } from 'react-router-dom';
import useAsync from '../hooks/useAsync';
import useBodyClass from '../hooks/useBodyClass';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { getAgenda, getAgendaList } from '../services/api';
import HtmlContent from '../components/HtmlContent';
import ShareButtons from '../components/ShareButtons';
import { AgendaRelated } from '../components/AgendaCard';
import Icon from '../components/Icon';
import NotFound from './NotFound';

export default function AgendaDetail() {
  const { slug } = useParams();
  const { data: a, loading } = useAsync(() => getAgenda(slug), [slug]);
  const { data: all } = useAsync(getAgendaList);
  useBodyClass('wp-singular agenda-template-default single single-agenda post-image-above-header featured-image-active');
  useDocumentTitle(a?.title);
  if (loading) return null;
  if (!a) return <NotFound />;

  return (
    <article id={`agenda-${a.slug}`} className="has-post-thumbnail">
      <div className="gb-element-633381d6">
        {a.image && <figure className="gb-element-016a7a36"><img className="gb-media-d3775fc7" src={a.image} alt={a.title} /></figure>}
        <div className="gb-element-d4761903">
          <p className="gb-text-7a944900"><span className="gb-shape"><Icon name="calendar" /></span><span className="gb-text">{a.dateLong}</span></p>
          <p className="gb-text-df43e613"><span className="gb-shape"><Icon name="clock" /></span><span className="gb-text">{a.time}</span></p>
          <p className="gb-text-14165d5f"><span className="gb-shape"><Icon name="pin" /></span><span className="gb-text">{a.place}</span></p>
        </div>
        <HtmlContent html={a.content} />
        <div><ShareButtons title={a.title} path={`/agenda/${a.slug}`} /></div>
        <div className="gb-element-91376ea5">
          <div className="module-title gb-element-b4ff1557 module_title"><h2 className="gb-text gb-text-4198a380">Agenda Lainnya</h2></div>
          <div className="show-future exclude-current">
            <div className="gb-looper-227a09a9">{all?.filter((x) => x.slug !== a.slug).map((x) => <AgendaRelated key={x.slug} item={x} />)}</div>
          </div>
        </div>
      </div>
    </article>
  );
}
